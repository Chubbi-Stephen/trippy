import { create } from 'zustand';
import { persist } from 'zustand/middleware';
import { CartItem, Shoe } from '../types';

interface CartState {
  items: CartItem[];
  isOpen: boolean;
  addItem: (shoe: Shoe, size: number) => void;
  removeItem: (id: string) => void;
  updateQuantity: (id: string, quantity: number) => void;
  clearCart: () => void;
  toggleCart: () => void;
  openCart: () => void;
  closeCart: () => void;
}

export const useCartStore = create<CartState>()(
  persist(
    (set, get) => ({
      items: [],
      isOpen: false,

      addItem: (shoe: Shoe, size: number) => {
        const id = `${shoe.id}-${size}`;
        const existing = get().items.find((item) => item.id === id);
        if (existing) {
          set({
            items: get().items.map((item) =>
              item.id === id
                ? { ...item, quantity: item.quantity + 1 }
                : item
            ),
          });
        } else {
          set({
            items: [...get().items, { id, shoe, size, quantity: 1 }],
          });
        }
      },

      removeItem: (id: string) => {
        set({ items: get().items.filter((item) => item.id !== id) });
      },

      updateQuantity: (id: string, quantity: number) => {
        if (quantity <= 0) {
          set({ items: get().items.filter((item) => item.id !== id) });
        } else {
          set({
            items: get().items.map((item) =>
              item.id === id ? { ...item, quantity } : item
            ),
          });
        }
      },

      clearCart: () => set({ items: [] }),
      toggleCart: () => set({ isOpen: !get().isOpen }),
      openCart: () => set({ isOpen: true }),
      closeCart: () => set({ isOpen: false }),
    }),
    {
      name: 'dness-cart',
      partialize: (state) => ({ items: state.items }),
    }
  )
);

// Helper selectors
export const selectCartTotal = (state: CartState) =>
  state.items.reduce((sum, item) => sum + item.shoe.price * item.quantity, 0);

export const selectCartCount = (state: CartState) =>
  state.items.reduce((sum, item) => sum + item.quantity, 0);
