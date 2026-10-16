export type Category = 'Paintings' | 'Prints' | 'Playground';

/**
 * Product status:
 * - 'now-selling'  → available, full price
 * - 'discount'     → available at discountPrice (discountPrice must be set)
 * - 'sold-out'     → not available for purchase
 */
export type ProductStatus = 'now-selling' | 'discount' | 'sold-out';

export interface Product {
  id: string;
  name: string;
  artist: string;          // replaces 'brand' — artist or "Trippy" for merch
  description: string;
  price: number;           // original / regular price
  discountPrice?: number;  // effective price when status === 'discount'
  image: string;
  medium?: string;         // e.g. "Acrylic on canvas", "Giclee print", "Cotton tee"
  dimensions?: string;     // e.g. "60 × 80 cm" — optional, mainly for paintings/prints
  category: Category;
  status: ProductStatus;
  featured: boolean;
}

export interface CartItem {
  id: string;        // = product.id (no size variant)
  product: Product;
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
  storeName: string;
  cloudinaryCloudName?: string;
  cloudinaryUploadPreset?: string;
}

export interface Order {
  id: string;
  items: CartItem[];
  customer: CustomerInfo;
  total: number;
  status: 'pending';
  createdAt: string;
}
