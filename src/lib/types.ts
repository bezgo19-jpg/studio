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
  id: string;
  name:string;
  quantity: string;
  cutType: string;
  price: number;
  preparationWeight?: number;
  finalWeight?: number;
}
export interface Order {
  id: string;
  customer: {
    name: string;
    phone: string;
    address: string;
    mapLink: string;
  };
  butcherId: string;
  butcherName?: string;
  items: OrderItem[];
  totalPrice: number;
  status: 'new' | 'accepted' | 'preparing' | 'prepared' | 'rejected' | 'ready to pickup';
  rejectionReason?: string;
  createdAt: Date;
  preparationTime?: number; // in seconds
}
