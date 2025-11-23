import { create } from 'zustand';
import { persist, devtools, StorageValue, PersistStorage } from 'zustand/middleware'; // persist, devtools ve StorageValue eklendi
import { Product } from '../types';

interface CartItem extends Product {
  quantity: number;
}

interface CartState {
  items: CartItem[];
  totalPrice: number;
  addToCart: (product: Product) => void;
  removeFromCart: (productId: string) => void;
  clearCart: () => void;
}

// Custom storage object for Zustand persist middleware
const customPersistStorage: PersistStorage<CartState> = {
  getItem: (name: string): StorageValue<CartState> | null => {
    if (typeof window === 'undefined') return null;
    const item = localStorage.getItem(name);
    if (!item) return null;
    return JSON.parse(item);
  },
  setItem: (name: string, value: StorageValue<CartState>): void => {
    if (typeof window === 'undefined') return;
    localStorage.setItem(name, JSON.stringify(value));
  },
  removeItem: (name: string): void => {
    if (typeof window === 'undefined') return;
    localStorage.removeItem(name);
  },
};

export const useCartStore = create<CartState>()(
  devtools(
    persist(
      (set, get) => ({
        items: [],
        totalPrice: 0,
        addToCart: (product) =>
          set((state) => {
            const existingItem = state.items.find((item) => item._id === product._id);
            if (existingItem) {
              const updatedItems = state.items.map((item) =>
                item._id === product._id ? { ...item, quantity: item.quantity + 1 } : item
              );
              return {
                items: updatedItems,
                totalPrice: state.totalPrice + product.price,
              };
            } else {
              const updatedItems = [...state.items, { ...product, quantity: 1 }];
              return {
                items: updatedItems,
                totalPrice: state.totalPrice + product.price,
              };
            }
          }),
        removeFromCart: (productId) =>
          set((state) => {
            const existingItem = state.items.find((item) => item._id === productId);
            if (existingItem) {
              if (existingItem.quantity === 1) {
                const updatedItems = state.items.filter((item) => item._id !== productId);
                return {
                  items: updatedItems,
                  totalPrice: state.totalPrice - existingItem.price,
                };
              } else {
                const updatedItems = state.items.map((item) =>
                  item._id === productId ? { ...item, quantity: item.quantity - 1 } : item
                );
                return {
                  items: updatedItems,
                  totalPrice: state.totalPrice - existingItem.price,
                };
              }
            }
            return state;
          }),
        clearCart: () => set({ items: [], totalPrice: 0 }),
      }),
      {
        name: 'cart-storage', // localStorage key
        storage: customPersistStorage, // Özel depolama objemizi kullan
      }
    )
  )
);
