'use client';

import { create } from 'zustand';
import { createJSONStorage, persist } from 'zustand/middleware';
import Product from '@/types/product';

type WishlistStore = {
  items: Product[];
  addItem: (product: Product) => void;
  removeItem: (productId: number) => void;
  isInWishlist: (productId: number) => boolean;
  clearWishlist: () => void;
};

const useWishlistStore = create<WishlistStore>()(
  persist(
    (set, get) => ({
      items: [],
      addItem: (product) =>
        set((state) => {
          if (state.items.some((item) => item.id === product.id)) {
            return state;
          }
          return { items: [...state.items, product] };
        }),
      removeItem: (productId) =>
        set((state) => ({
          items: state.items.filter((item) => item.id !== productId)
        })),
      isInWishlist: (productId) => get().items.some((item) => item.id === productId),
      clearWishlist: () => set({ items: [] })
    }),
    {
      name: 'wishlist-storage',
      storage: createJSONStorage(() => localStorage)
    }
  )
);

export default useWishlistStore;
