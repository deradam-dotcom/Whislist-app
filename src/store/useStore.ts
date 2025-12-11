import { create } from 'zustand';
import { createJSONStorage, persist } from 'zustand/middleware';

type AppState = {
  count: number;
  increment: () => void;
  decrement: () => void;
  reset: () => void;
};

export const useStore = create<AppState>()(
  persist(
    (set) => ({
      count: 0,
      increment: () => set((state) => ({ count: state.count + 1 })),
      decrement: () => set((state) => ({ count: state.count - 1 })),
      reset: () => set({ count: 0 })
    }),
    {
      name: 'wishlist-app-storage',
      storage: createJSONStorage(() => localStorage)
    }
  )
);
