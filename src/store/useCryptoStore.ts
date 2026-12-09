import { create } from 'zustand';
import { persist } from 'zustand/middleware';

interface CryptoStore {
  favorites: string[];
  toggleFavorite: (id: string) => void;
  clearFavorites: () => void;
}

export const useCryptoStore = create<CryptoStore>()(
  persist(
    (set) => ({
      favorites: [],

      toggleFavorite: (id) =>
        set((state) => ({
          favorites: state.favorites.includes(id)
            ? state.favorites.filter((item) => item !== id)
            : [...state.favorites, id],
        })),

      clearFavorites: () => set({ favorites: [] }),
    }),
    {
      name: 'pulso-abierto-favorites',
    }
  )
); 