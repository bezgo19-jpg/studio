import type { Butcher, Order } from './types';

const meatMenu = {
  chicken: [
    { name: 'Chicken Leg', category: 'Chicken' },
    { name: 'Chicken Whole', category: 'Chicken' },
    { name: 'Chicken Meat', category: 'Chicken' },
    { name: 'Chicken Breast Bone', category: 'Chicken' },
    { name: 'Chicken Breast Boneless', category: 'Chicken' },
    { name: 'Chicken Lollipop', category: 'Chicken' },
    { name: 'Chicken Parts', category: 'Chicken' },
    { name: 'Chicken Nadan', category: 'Chicken' },
    { name: 'Chicken Thigh', category: 'Chicken' },
  ],
  mutton: [
    { name: 'Mutton Meat', category: 'Mutton' },
    { name: 'Mutton Rib', category: 'Mutton' },
    { name: 'Mutton Boneless', category: 'Mutton' },
    { name: 'Mutton Liver', category: 'Mutton' },
    { name: 'Mutton Brain', category: 'Mutton' },
    { name: 'Mutton Head', category: 'Mutton' },
    { name: 'Mutton Botty', category: 'Mutton' },
    { name: 'Mutton Paaya (leg)', category: 'Mutton' },
  ],
  beef: [
    { name: 'Beef Meat', category: 'Beef' },
    { name: 'Beef Boneless', category: 'Beef' },
    { name: 'Beef Bone', category: 'Beef' },
  ],
};

const fishMenu = {
  seawater: [
      { name: 'Mackerel', malayalam: 'അയല', manglish: 'ayala' },
      { name: 'Sardine', malayalam: 'മത്തി', manglish: 'mathi' },
      { name: 'Bullseye', malayalam: 'ചെമ്പല്ലി', manglish: 'chemballi' },
      { name: 'Tuna', malayalam: 'ചൂര', manglish: 'choora' },
      { name: 'Prawns', malayalam: 'ചെമ്മീൻ', manglish: 'chemmeen' },
      { name: 'Tiger Prawns', malayalam: 'ടൈഗർ ചെമ്മീൻ', manglish: 'tiger chemmeen' },
      { name: 'Kazhanthal Prawns', malayalam: 'കഴന്തൻ ചെമ്മീൻ', manglish: 'kazhanthal prawns' },
      { name: 'Pink Perch', malayalam: 'കിളിമീൻ', manglish: 'kilimeen' },
      { name: 'Pony Fish', malayalam: 'മുള്ളൻ', manglish: 'mullan' },
      { name: 'Black Pomfret', malayalam: 'കറുത്ത ആവോലി', manglish: 'black avoli' },
      { name: 'White Pomfret', malayalam: 'വെള്ള ആവോലി', manglish: 'white avoli' },
      { name: 'Emperor', malayalam: 'എരി', manglish: 'eari fish' },
      { name: 'Anchovy', malayalam: 'നെത്തോലി', manglish: 'nethal' },
      { name: 'Sheelavu', malayalam: 'ശീലാവ്', manglish: 'sheelavu' },
      { name: 'Kozhuva', malayalam: 'കൊഴുവ', manglish: 'kozhuva' },
      { name: 'Sea Bass', malayalam: 'കാളാഞ്ചി', manglish: 'kalanji' },
      { name: 'Milk Fish', malayalam: 'പൂമീൻ', manglish: 'poomeen' },
      { name: 'Silver Mullet', malayalam: 'കണമ്പ്', manglish: 'kanambu' },
      { name: 'Sole Fish', malayalam: 'മാന്തൾ', manglish: 'manthal' },
      { name: 'King Fish', malayalam: 'അയ്‌കോറ', manglish: 'aykora' },
      { name: 'Crab', malayalam: 'ഞണ്ട്', manglish: 'crab' },
      { name: 'Squid', malayalam: 'കൂന്തൾ', manglish: 'koonthal' },
      { name: 'Hamour', malayalam: 'ഹാമൂർ', manglish: 'hamour' },
      { name: 'Trevally', malayalam: 'വറ്റ', manglish: 'vatta' },
      { name: 'Catfish', malayalam: 'ഏട്ട', manglish: 'eatta' },
  ],
  meat_items: [
      { name: 'Kera', malayalam: 'കേര', manglish: 'kera' },
      { name: 'Butter Fish', malayalam: 'മോദ', manglish: 'modha' },
      { name: 'Sail Fish', malayalam: 'ഓല നെയ്മീൻ', manglish: 'ola neymeen' },
      { name: 'Trevally', malayalam: 'വറ്റ', manglish: 'vatta' },
      { name: 'Otti Modha', malayalam: 'ഒട്ടി മോദ', manglish: 'otti modha' },
      { name: 'King Fish', malayalam: 'അയ്‌കോറ', manglish: 'aykora' },
      { name: 'Milk Fish', malayalam: 'പൂമീൻ', manglish: 'poomeen' },
      { name: 'Shark', malayalam: 'സ്രാവ്', manglish: 'sravu' },
      { name: 'Catfish', malayalam: 'ഏട്ട', manglish: 'eatta' },
  ],
  freshwater: [
      { name: 'Dam Pomfret', malayalam: 'ഡാം ആവോലി', manglish: 'dam avoli' },
      { name: 'Dam Carp', malayalam: 'ഡാം കട്‌ല', manglish: 'dam katla' },
      { name: 'Dam Ruben', malayalam: 'ഡാം വാള', manglish: 'dam vaala' },
      { name: 'Dam Labeo', malayalam: 'ഡാം രോഹു', manglish: 'dam roohu' },
      { name: 'Tilapia', malayalam: 'സിലോപ്പിയ', manglish: 'silopia' },
      { name: 'White Prawns', malayalam: 'വെള്ള ചെമ്മീൻ', manglish: 'chemmeen white' },
  ],
};

const generateMenuItems = (items: { name: string; category?: string; malayalam?: string; manglish?: string }[]) => {
  return items.map((item, index) => ({
    ...item,
    price: parseFloat((Math.random() * (300 - 100) + 100).toFixed(2)),
    available: Math.random() > 0.2,
    unit: 'weight' as 'weight' | 'nos',
    size: 'all' as 'small' | 'medium' | 'big' | 'all',
    category: item.category || 'Default',
  }));
};


export const butchers: Butcher[] = [
  {
    id: 'usaj',
    name: 'Usaj Chicken Meat',
    username: 'usajmeathub',
    password_bcrypt: '$2a$10$verysecurepasswordhashusaj', // usaj@123 - NOTE: this is not a real bcrypt hash
    menu: [
      { name: 'Chicken', items: generateMenuItems(meatMenu.chicken) },
      { name: 'Mutton', items: generateMenuItems(meatMenu.mutton) },
      { name: 'Beef', items: generateMenuItems(meatMenu.beef) },
    ],
  },
  {
    id: 'pkd',
    name: 'Pkd Stall',
    username: 'pkdstall',
    password_bcrypt: '$2a$10$verysecurepasswordhashpkd', // pkd@123
    menu: [
      { name: 'Chicken', items: generateMenuItems(meatMenu.chicken) },
      { name: 'Mutton', items: generateMenuItems(meatMenu.mutton) },
    ],
  },
  {
    id: 'kak',
    name: 'KAK Sea Food',
    username: 'kakfishhub',
    password_bcrypt: '$2a$10$verysecurepasswordhashkak', // kak@123
    menu: [
        { name: 'Sea Water Fish', items: generateMenuItems(fishMenu.seawater).map(i => ({ ...i, category: 'Sea Water Fish' })) },
        { name: 'Meat Items Fish', items: generateMenuItems(fishMenu.meat_items).map(i => ({ ...i, category: 'Meat Items Fish' })) },
        { name: 'Fresh Water Fish', items: generateMenuItems(fishMenu.freshwater).map(i => ({ ...i, category: 'Fresh Water Fish' })) },
    ],
  },
  {
    id: 'ka-sons',
    name: 'KA Sons Fish',
    username: 'kasonsfishhub',
    password_bcrypt: '$2a$10$verysecurepasswordhashkasons', // kasons@123
    menu: [
        { name: 'Sea Water Fish', items: generateMenuItems(fishMenu.seawater).map(i => ({ ...i, category: 'Sea Water Fish' })) },
        { name: 'Meat Items Fish', items: generateMenuItems(fishMenu.meat_items).map(i => ({ ...i, category: 'Meat Items Fish' })) },
        { name: 'Fresh Water Fish', items: generateMenuItems(fishMenu.freshwater).map(i => ({ ...i, category: 'Fresh Water Fish' })) },
    ],
  },
  {
    id: 'alif',
    name: 'Alif Fish Market',
    username: 'aliffishhub',
    password_bcrypt: '$2a$10$verysecurepasswordhashalif', // alif@123
    menu: [
        { name: 'Sea Water Fish', items: generateMenuItems(fishMenu.seawater).map(i => ({ ...i, category: 'Sea Water Fish' })) },
        { name: 'Meat Items Fish', items: generateMenuItems(fishMenu.meat_items).map(i => ({ ...i, category: 'Meat Items Fish' })) },
        { name: 'Fresh Water Fish', items: generateMenuItems(fishMenu.freshwater).map(i => ({ ...i, category: 'Fresh Water Fish' })) },
    ],
  },
];

const MOCK_PASSWORDS: Record<string, string> = {
  usajmeathub: 'usaj@123',
  kakfishhub: 'kak@123',
  kasonsfishhub: 'kasons@123',
  aliffishhub: 'alif@123',
  pkdstall: 'pkd@123',
};

// In a real app, you would have a proper backend authentication.
// This is a simplified check for demonstration purposes.
export const checkCredentials = (username: string, pass: string): Butcher | null => {
    const expectedPassword = MOCK_PASSWORDS[username];
    if (!expectedPassword || expectedPassword !== pass) {
        return null;
    }
    return butchers.find(b => b.username === username) || null;
}

export const mockOrders: Order[] = [
  {
    id: 'ORD-001',
    customer: { name: 'JAYARAJ.V.S', phone: '8606442999', address: 'No-19,Garden Avenue,Off Chittoor road,Manapullikavu,Palakkad-678013', mapLink: 'https://maps.app.goo.gl/fAjkCHBLvU3HmbjB7' },
    butcherId: 'kak',
    items: [ {id: 'item-1', name: 'Sardine', quantity: '1kg', cutType: 'cleaned', price: 209.00 } ],
    totalPrice: 209.00,
    status: 'new',
    createdAt: new Date(new Date().getTime() - 10 * 60000), // 10 minutes ago
  },
  {
    id: 'ORD-002',
    customer: { name: 'Customer B', phone: '8281032786', address: 'House number 15,Opposite kakkotkav temple,Nakshathra nagar,Kodunthirapully', mapLink: 'https://maps.app.goo.gl/k3xbLzKtYoKNn27T9' },
    butcherId: 'usaj',
    items: [ {id: 'item-2', name: 'Chicken Breast Boneless', quantity: '0.5kg', cutType: 'medium curry', price: 194.50 } ],
    totalPrice: 194.50,
    status: 'new',
    createdAt: new Date(new Date().getTime() - 15 * 60000), // 15 minutes ago
  },
    {
    id: 'ORD-003',
    customer: { name: 'Customer B', phone: '8281032786', address: 'House number 15,Opposite kakkotkav temple,Nakshathra nagar,Kodunthirapully', mapLink: 'https://maps.app.goo.gl/k3xbLzKtYoKNn27T9' },
    butcherId: 'kak',
    items: [ {id: 'item-3', name: 'Sail Fish', quantity: '1.55kg', cutType: 'fry cut', price: 742.45 } ],
    totalPrice: 742.45,
    status: 'preparing',
    createdAt: new Date(new Date().getTime() - 30 * 60000),
  },
  {
    id: 'ORD-004',
    customer: { name: 'Haridasn C K', phone: '9037110943', address: 'Chokkathukalam ,Opp co op college ,OLAVAKKODE,9037110943', mapLink: 'https://maps.app.goo.gl/8Ey19wab3tWCA8L59' },
    butcherId: 'usaj',
    items: [ {id: 'item-4', name: 'Chicken Leg', quantity: '0.5kg', cutType: 'don\'t cut', price: 139.50 }, {id: 'item-5', name: 'Chicken Breast Bone', quantity: '0.5kg', cutType: 'none', price: 139.50 } ],
    totalPrice: 279.00,
    status: 'prepared',
    createdAt: new Date(new Date().getTime() - 120 * 60000),
    preparationTime: 1140, // 19 minutes
  },
  {
    id: 'ORD-005',
    customer: { name: 'Omg villa parak', phone: '7736574477', address: 'Villa number 10,Karekkad', mapLink: 'https://maps.app.goo.gl/ajdB7QMXbFDFyg497' },
    butcherId: 'pkd',
    items: [ {id: 'item-6', name: 'Mutton Boneless', quantity: '1kg', cutType: 'curry cut', price: 800.00 } ],
    totalPrice: 800.00,
    status: 'rejected',
    rejectionReason: 'Out of stock',
    createdAt: new Date(new Date().getTime() - 180 * 60000),
  },
];
