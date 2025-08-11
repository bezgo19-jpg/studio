// IMPORTANT: This file should be used on the server-side, for example in Next.js API routes or `getServerSideProps`.
// It uses Application Default Credentials for authentication and should not be exposed to the client.

'use server';

import { google } from 'googleapis';
import type { Butcher, Order, MenuItem, MenuCategory } from '@/lib/types';
import { z } from 'zod';

// Zod schemas for validation
const OrderItemSchema = z.object({
  id: z.string(),
  name: z.string(),
  quantity: z.string(),
  cutType: z.string(),
  price: z.number(),
  preparationWeight: z.number().optional(),
  finalWeight: z.number().optional(),
});

const OrderSchema = z.object({
  id: z.string(),
  customer: z.object({
    name: z.string(),
    phone: z.string(),
    address: z.string(),
    mapLink: z.string(),
  }),
  butcherId: z.string(),
  butcherName: z.string().optional(),
  items: z.array(OrderItemSchema),
  totalPrice: z.number(),
  status: z.enum(['new', 'accepted', 'preparing', 'prepared', 'rejected', 'ready to pickup']),
  rejectionReason: z.string().optional(),
  createdAt: z.date(),
  preparationTime: z.number().optional(),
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
    const rows = await getSheetData(MENU_SHEET_ID, 'MenuItems!A2:I');
    if (!rows) return [];

    const items: MenuItem[] = rows
      .filter(row => row[0] === butcherId) // Filter by butcherId
      .map(row => ({
        name: row[2],
        malayalam: row[3] || '',
        manglish: row[4] || '',
        category: row[1],
        price: parseFloat(row[5]) || 0,
        available: row[6] === 'TRUE',
        unit: row[7] === 'nos' ? 'nos' : 'weight',
        size: ['small', 'medium', 'big', 'all'].includes(row[8]) ? row[8] : 'all',
        nosDetails: row[7] === 'nos' ? { minWeight: parseFloat(row[9]) || 0, maxWeight: parseFloat(row[10]) || 0 } : undefined,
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
    // This is a complex operation. A simplified approach:
    // 1. Read all menu items.
    // 2. Filter out items for the current butcher.
    // 3. Append the updated items.
    // 4. Clear the sheet range for that butcher and write the new data.
    // For this example, we'll just log the action. A full implementation would be much more involved.
    console.log(`Updating menu for butcher ${butcherId} in Google Sheets.`);
    console.log(JSON.stringify(menu, null, 2));
    // In a real implementation, you would use sheets.spreadsheets.values.update or .batchUpdate
}


// --- Order Functions ---

export async function getOrders(butcherId: string): Promise<Order[]> {
    const rows = await getSheetData(ORDERS_SHEET_ID, 'Orders!A2:M');
    if (!rows) return [];

    return rows
        .filter(row => row[4] === butcherId) // Filter by Butcher ID
        .map(row => {
            let items = [];
            try {
                // Assuming items are stored as a JSON string in a single cell
                items = JSON.parse(row[6]); 
            } catch {
                // Handle cases where it might not be valid JSON
                items = [{id: 'parse-err', name: 'Invalid Item Data', quantity: 'N/A', cutType: 'N/A', price: 0}];
            }

            return OrderSchema.parse({
                id: row[0],
                customer: {
                    name: row[1],
                    phone: row[2],
                    address: row[3],
                    mapLink: 'https://maps.google.com', // Placeholder
                },
                butcherId: row[4],
                butcherName: row[5] || '',
                items: items,
                totalPrice: parseFloat(row[7]) || 0,
                status: row[8] || 'new',
                createdAt: new Date(row[9]),
                rejectionReason: row[10] || '',
                preparationTime: parseFloat(row[11]) || undefined,
            })
        });
}

export async function updateOrder(orderId: string, updates: Partial<Order>): Promise<void> {
    if (!ORDERS_SHEET_ID) {
        console.warn("ORDERS_SHEET_ID environment variable not set. Cannot update order.");
        return;
    }
    const sheets = getSheetsClient();
    const rows = await getSheetData(ORDERS_SHEET_ID, 'Orders!A2:A'); // Get all Order IDs
    if (!rows) {
        throw new Error("Could not read orders from sheet.");
    }
    
    const rowIndex = rows.findIndex(row => row[0] === orderId);
    if (rowIndex === -1) {
        throw new Error(`Order with ID ${orderId} not found.`);
    }

    const rowToUpdate = rowIndex + 2; // +1 for 0-indexing, +1 for header row

    // This is a simplified update. A robust solution would read the row, update fields, and write back.
    // Here, we just update status and reason, which are in specific columns.
    if (updates.status) {
         await sheets.spreadsheets.values.update({
            spreadsheetId: ORDERS_SHEET_ID,
            range: `Orders!I${rowToUpdate}`,
            valueInputOption: 'USER_ENTERED',
            requestBody: {
                values: [[updates.status]]
            }
        });
    }
    if (updates.rejectionReason) {
         await sheets.spreadsheets.values.update({
            spreadsheetId: ORDERS_SHEET_ID,
            range: `Orders!K${rowToUpdate}`,
            valueInputOption: 'USER_ENTERED',
            requestBody: {
                values: [[updates.rejectionReason]]
            }
        });
    }
     if (updates.preparationTime) {
         await sheets.spreadsheets.values.update({
            spreadsheetId: ORDERS_SHEET_ID,
            range: `Orders!L${rowToUpdate}`,
            valueInputOption: 'USER_ENTERED',
            requestBody: {
                values: [[updates.preparationTime]]
            }
        });
    }
    if (updates.items) {
         await sheets.spreadsheets.values.update({
            spreadsheetId: ORDERS_SHEET_ID,
            range: `Orders!G${rowToUpdate}`,
            valueInputOption: 'USER_ENTERED',
            requestBody: {
                values: [[JSON.stringify(updates.items)]]
            }
        });
    }
    
    // Clear cache for orders so next fetch gets fresh data
    cache.delete(`${ORDERS_SHEET_ID}-Orders!A2:M`);
}
