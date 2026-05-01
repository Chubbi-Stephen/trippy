export type ShoeCategory = 'Sneakers' | 'Heels' | 'Loafers' | 'Boots' | 'Sandals';
export type Gender = 'Men' | 'Women' | 'Unisex';

export interface Shoe {
  id: string;
  name: string;
  brand: string;
  description: string;
  price: number;
  image: string;
  sizes: number[];
  category: ShoeCategory;
  gender: Gender;
  featured: boolean;
  inStock: boolean;
}

export interface CartItem {
  id: string;
  shoe: Shoe;
  size: number;
  quantity: number;
}

export interface CustomerInfo {
  fullName: string;
  phone: string;
  address: string;
  notes: string;
}

export interface AppConfig {
  whatsappNumber: string;
  paystackPublicKey: string;
  storeName: string;
}

export interface Order {
  id: string;
  items: CartItem[];
  customer: CustomerInfo;
  total: number;
  status: 'pending' | 'paid';
  paymentRef?: string;
  createdAt: string;
}
