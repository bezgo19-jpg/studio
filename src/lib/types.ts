export interface MenuItem {
  name: string;
  category: string;
  price: number;
  available: boolean; // This will be managed in-app, not from the sheet
  unit: 'weight' | 'nos';
  size: 'small' | 'medium' | 'big' | 'all' | '-';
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
  password_bcrypt: string;
  menu: MenuCategory[];
}

export interface OrderItem {
  name:string;
  quantity: string;
  cutType: string;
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
