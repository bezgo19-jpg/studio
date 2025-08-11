// IMPORTANT: This file should be used on the server-side, for example in Next.js API routes or `getServerSideProps`.
// It uses Application Default Credentials for authentication and should not be exposed to the client.

'use server';

import { google } from 'googleapis';
import type { Butcher, Order, MenuItem, MenuCategory, OrderItem } from '@/lib/types';
import { z } from 'zod';

// Zod schemas for validation
const OrderItemSchema = z.object({
  name: z.string(),
  quantity: z.string(),
  cutType: z.string(),
  price: z.number(),
  preparationWeight: z.number().optional(),
  finalWeight: z.number().optional(),
});

const OrderSchema = z.object({
  id: z.string(),
  butcherId: z.string(),
  butcherName: z.string().optional(),
  items: z.array(OrderItemSchema),
  status: z.enum(['new', 'accepted', 'preparing', 'prepared', 'rejected', 'ready to pickup']),
  rejectionReason: z.string().optional(),
  createdAt: z.date(),
  preparationTime: z.number().optional(),
  finalWeight: z.number().optional(),
  preparationWeight: z.number().optional(),
});

// Hardcoded butcher credentials
const butchers: Omit<Butcher, 'menu'>[] = [
    { id: 'usaj', name: 'Usaj Meat Hub', username: 'usajmeathub', password_bcrypt: 'usaj@123' },
    { id: 'kak', name: 'KAK Fish Hub', username: 'kakfishhub', password_bcrypt: 'kak@123' },
    { id: 'ka-sons', name: 'KA Sons Fish Hub', username: 'kasonsfishhub', password_bcrypt: 'kasons@123' },
    { id: 'alif', name: 'Alif Fish Hub', username: 'aliffishhub', password_bcrypt: 'alif@123' },
    { id: 'pkd', name: 'PKD Stall', username: 'pkdstall', password_bcrypt: 'pkd@123' },
];


const getAuth = () => {
    return new google.auth.GoogleAuth({
        scopes: ['https://www.googleapis.com/auth/spreadsheets'],
    });
};

const getSheetsClient = () => {
    const auth = getAuth();
    return google.sheets({ version: 'v4', auth });
}

const MENU_SHEET_ID = process.env.MENU_SHEET_ID;
const ORDERS_SHEET_ID = process.env.ORDERS_SHEET_ID;

// A simple in-memory cache to avoid re-fetching the same data too often.
const cache = new Map<string, { data: any, timestamp: number }>();
const CACHE_TTL = 5 * 1000; // 5 seconds

async function getSheetData(sheetId: string | undefined, range: string) {
    if (!sheetId) {
        console.warn(`A Google Sheet ID is not set for range ${range}. Returning empty data.`);
        return [];
    }
    const cacheKey = `${sheetId}-${range}`;
    const cachedEntry = cache.get(cacheKey);
    if (cachedEntry && (Date.now() - cachedEntry.timestamp < CACHE_TTL)) {
        return cachedEntry.data;
    }

    const sheets = getSheetsClient();
    try {
        const response = await sheets.spreadsheets.values.get({
            spreadsheetId: sheetId,
            range: range,
        });
        const data = response.data.values;
        cache.set(cacheKey, { data, timestamp: Date.now() });
        return data;
    } catch (error) {
        console.error(`Error fetching sheet data for range ${range}:`, error);
        throw new Error(`Could not fetch data from sheet for range: ${range}`);
    }
}


// --- Butcher and Auth Functions ---
export async function getButchers(): Promise<Omit<Butcher, 'password_bcrypt' | 'menu'>[]> {
    return butchers.map(({ password_bcrypt, ...user }) => user);
}

export async function authenticateButcher(username: string, pass: string): Promise<Butcher | null> {
    const foundUser = butchers.find(b => b.username === username && b.password_bcrypt === pass);
    if (foundUser) {
        // Don't send password to client
        const { password_bcrypt, ...user } = foundUser;
        return user as Butcher;
    }
    return null;
}

// --- Menu Functions ---

export async function getButcherMenu(butcherId: string): Promise<MenuCategory[]> {
    // Each butcher's menu is in a tab named after their ID.
    const range = `'${butcherId}'!A2:J`; 
    const rows = await getSheetData(MENU_SHEET_ID, range);
    if (!rows) return [];

    const items: MenuItem[] = rows.map(row => ({
        category: row[0],
        name: row[1],
        malayalam: row[2] || '',
        manglish: row[3] || '',
        price: parseFloat(row[4]) || 0,
        available: row[5] === 'TRUE',
        unit: row[6] === 'nos' ? 'nos' : 'weight',
        size: ['small', 'medium', 'big', 'all'].includes(row[7]) ? row[7] : 'all',
        nosDetails: row[6] === 'nos' ? { minWeight: parseFloat(row[8]) || 0, maxWeight: parseFloat(row[9]) || 0 } : undefined,
    }));
      
    // Group items by category
    const categories: { [key: string]: MenuItem[] } = {};
    items.forEach(item => {
        if (!categories[item.category]) {
            categories[item.category] = [];
        }
        categories[item.category].push(item);
    });

    return Object.keys(categories).map(categoryName => ({
        name: categoryName,
        items: categories[categoryName],
    }));
}

export async function updateButcherMenu(butcherId: string, menu: MenuCategory[]): Promise<void> {
    if (!MENU_SHEET_ID) {
        console.warn("MENU_SHEET_ID is not set. Skipping menu update.");
        return;
    }
    console.log(`Updating menu for butcher ${butcherId} in tab '${butcherId}' of Google Sheet.`);
    console.log(JSON.stringify(menu, null, 2));
}


// --- Order Functions ---

export async function getOrders(butcherId: string): Promise<Order[]> {
    const range = `'${butcherId}'!A2:G`;
    const rows = await getSheetData(ORDERS_SHEET_ID, range);
    if (!rows || rows.length === 0) return [];

    return rows.map((row, index) => {
        const orderId = row[0] || (index + 2).toString();
        const itemNames = (row[1] || '').split(',').map((s: string) => s.trim());
        const quantities = (row[2] || '').split(',').map((s: string) => s.trim());
        const cutTypes = (row[3] || '').split(',').map((s: string) => s.trim());
        
        const items: OrderItem[] = itemNames.map((name, i) => ({
            name: name,
            quantity: quantities[i] || '',
            cutType: cutTypes[i] || '',
            price: 0, // Price is not in the new sheet structure
        }));
        
        const statusString = (row[6] || 'new').toLowerCase();
        const status: Order['status'] = ['new', 'accepted', 'preparing', 'prepared', 'rejected', 'ready to pickup'].includes(statusString) 
            ? statusString as Order['status']
            : 'new';

        return OrderSchema.parse({
            id: orderId,
            butcherId: butcherId,
            items: items,
            status: status,
            preparationWeight: parseFloat(row[4]) || undefined,
            finalWeight: parseFloat(row[5]) || undefined,
            createdAt: new Date(), // Using fetch time as creation time
        });
    }).filter(order => order.id && (order.status === 'new' || order.status === 'preparing' || order.status === 'accepted' || order.status === 'ready to pickup'));
}

export async function updateOrder(orderId: string, updates: Partial<Order>): Promise<void> {
    if (!ORDERS_SHEET_ID || !updates.butcherId) {
        console.warn("ORDERS_SHEET_ID or ButcherID not provided. Cannot update order.");
        return;
    }
    const { butcherId } = updates;
    const sheets = getSheetsClient();
    const range = `'${butcherId}'!A2:A`; // Find row by Order No (ID) in column A
    
    const rows = await getSheetData(ORDERS_SHEET_ID, range);
    if (!rows) {
        throw new Error(`Could not read orders from tab '${butcherId}'.`);
    }
    
    const rowIndex = rows.findIndex(row => row[0] === orderId);
    if (rowIndex === -1) {
        throw new Error(`Order with ID ${orderId} not found in tab '${butcherId}'.`);
    }

    const rowToUpdate = rowIndex + 2;

    if (updates.status) {
         await sheets.spreadsheets.values.update({
            spreadsheetId: ORDERS_SHEET_ID,
            range: `'${butcherId}'!G${rowToUpdate}`,
            valueInputOption: 'USER_ENTERED',
            requestBody: { values: [[updates.status]] }
        });
    }
    if (updates.preparationWeight) {
         await sheets.spreadsheets.values.update({
            spreadsheetId: ORDERS_SHEET_ID,
            range: `'${butcherId}'!E${rowToUpdate}`,
            valueInputOption: 'USER_ENTERED',
            requestBody: { values: [[updates.preparationWeight]] }
        });
    }
     if (updates.finalWeight) {
         await sheets.spreadsheets.values.update({
            spreadsheetId: ORDERS_SHEET_ID,
            range: `'${butcherId}'!F${rowToUpdate}`,
            valueInputOption: 'USER_ENTERED',
            requestBody: { values: [[updates.finalWeight]] }
        });
    }
    
    cache.delete(`${ORDERS_SHEET_ID}-'${butcherId}'!A2:G`);
}
