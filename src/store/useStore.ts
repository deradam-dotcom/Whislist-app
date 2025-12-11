import { create } from 'zustand';
import { createJSONStorage, persist } from 'zustand/middleware';

type AppState = {};

const useStore = create<AppState>()(
  persist(() => ({}), {
    name: 'wishlist-app-storage',
    storage: createJSONStorage(() => localStorage)
  })
);

export default useStore;
