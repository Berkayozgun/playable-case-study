import { create } from 'zustand';
import { persist, devtools } from 'zustand/middleware'; // persist ve devtools eklendi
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
        getStorage: () => (typeof window !== 'undefined' ? localStorage : undefined), // Sadece istemci tarafında localStorage kullan
      }
    )
  )
);
