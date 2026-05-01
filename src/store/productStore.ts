import { create } from 'zustand';
import { persist } from 'zustand/middleware';
import { Shoe, AppConfig, Order } from '../types';
import { seedShoes } from '../data/seedData';

interface ProductState {
  shoes: Shoe[];
  config: AppConfig;
  orders: Order[];
  adminAuthenticated: boolean;
  setShoes: (shoes: Shoe[]) => void;
  addShoe: (shoe: Shoe) => void;
  updateShoe: (id: string, updates: Partial<Shoe>) => void;
  deleteShoe: (id: string) => void;
  updateConfig: (config: Partial<AppConfig>) => void;
  addOrder: (order: Order) => void;
  setAdminAuth: (auth: boolean) => void;
  initializeData: () => void;
}

const defaultConfig: AppConfig = {
  whatsappNumber: '+2348012345678',
  paystackPublicKey: 'pk_test_xxxxxxxxxxxxx',
  storeName: 'Dness Apparels',
};

export const useProductStore = create<ProductState>()(
  persist(
    (set, get) => ({
      shoes: [],
      config: defaultConfig,
      orders: [],
      adminAuthenticated: false,

      setShoes: (shoes) => set({ shoes }),

      addShoe: (shoe) => set({ shoes: [...get().shoes, shoe] }),

      updateShoe: (id, updates) =>
        set({
          shoes: get().shoes.map((s) =>
            s.id === id ? { ...s, ...updates } : s
          ),
        }),

      deleteShoe: (id) =>
        set({ shoes: get().shoes.filter((s) => s.id !== id) }),

      updateConfig: (config) =>
        set({ config: { ...get().config, ...config } }),

      addOrder: (order) => set({ orders: [...get().orders, order] }),

      setAdminAuth: (auth) => set({ adminAuthenticated: auth }),

      initializeData: () => {
        if (get().shoes.length === 0) {
          set({ shoes: seedShoes });
        }
      },
    }),
    {
      name: 'dness-products',
      partialize: (state) => ({
        shoes: state.shoes,
        config: state.config,
        orders: state.orders,
      }),
    }
  )
);
