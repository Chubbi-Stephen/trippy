import { create } from 'zustand';
import { persist } from 'zustand/middleware';
import { Product, AppConfig, Order } from '../types';
import { seedProducts } from '../data/seedData';

interface ProductState {
  products: Product[];
  config: AppConfig;
  orders: Order[];
  adminAuthenticated: boolean;
  setProducts: (products: Product[]) => void;
  addProduct: (product: Product) => void;
  updateProduct: (id: string, updates: Partial<Product>) => void;
  deleteProduct: (id: string) => void;
  updateConfig: (config: Partial<AppConfig>) => void;
  addOrder: (order: Order) => void;
  setAdminAuth: (auth: boolean) => void;
  initializeData: () => void;
}

const defaultConfig: AppConfig = {
  whatsappNumber: '+2348012345678',
  paystackPublicKey: 'pk_test_xxxxxxxxxxxxx',
  storeName: 'Dness Apparels',
  cloudinaryCloudName: '',
  cloudinaryUploadPreset: '',
};

export const useProductStore = create<ProductState>()(
  persist(
    (set, get) => ({
      products: [],
      config: defaultConfig,
      orders: [],
      adminAuthenticated: false,

      setProducts: (products) => set({ products }),

      addProduct: (product) => set({ products: [...get().products, product] }),

      updateProduct: (id, updates) =>
        set({
          products: get().products.map((p) =>
            p.id === id ? { ...p, ...updates } : p
          ),
        }),

      deleteProduct: (id) =>
        set({ products: get().products.filter((p) => p.id !== id) }),

      updateConfig: (config) =>
        set({ config: { ...get().config, ...config } }),

      addOrder: (order) => set({ orders: [...get().orders, order] }),

      setAdminAuth: (auth) => set({ adminAuthenticated: auth }),

      initializeData: () => {
        if (get().products.length === 0) {
          set({ products: seedProducts });
        }
      },
    }),
    {
      name: 'dness-products',
      partialize: (state) => ({
        products: state.products,
        config: state.config,
        orders: state.orders,
      }),
    }
  )
);
