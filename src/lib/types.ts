export interface MenuItem {
  name: string;
  malayalam?: string;
  manglish?: string;
  category: string;
  price: number;
  available: boolean;
  unit: 'weight' | 'nos';
  size: 'small' | 'medium' | 'big' | 'all';
  nosDetails?: {
    minWeight: number;
    maxWeight: number;
  };
}

export interface MenuCategory {
  name: string;
  items: MenuItem[];
}

export interface Butcher {
  id: string;
  name: string;
  username: string;
  password_bcrypt: string; // Storing plain text passwords is a security risk
  menu: MenuCategory[];
}

export interface OrderItem {
  name:string;
  quantity: string;
  cutType: string;
  price: number; // Note: price is no longer in the sheet, will be set to 0
  preparationWeight?: number;
  finalWeight?: number;
}
export interface Order {
  id: string; // Order No
  butcherId: string;
  butcherName?: string;
  items: OrderItem[];
  status: 'new' | 'accepted' | 'preparing' | 'prepared' | 'rejected' | 'ready to pickup';
  createdAt: Date; // This will be the time of fetch, as it's not in the sheet.
  rejectionReason?: string;
  preparationTime?: number; // in seconds
  finalWeight?: number;
  preparationWeight?: number;
}
