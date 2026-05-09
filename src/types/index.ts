export type Category = 'Sneakers' | 'Heels' | 'Loafers' | 'Boots' | 'Sandals' | 'Watches' | 'Bags' | 'Accessories';
export type Gender = 'Men' | 'Women' | 'Unisex';

export interface Product {
  id: string;
  name: string;
  brand: string;
  description: string;
  price: number;
  image: string;
  sizes: string[];
  category: Category;
  gender: Gender;
  featured: boolean;
  inStock: boolean;
}

export interface CartItem {
  id: string;
  product: Product;
  size: string;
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
  cloudinaryCloudName?: string;
  cloudinaryUploadPreset?: string;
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
