import { create } from "zustand";
import { persist } from "zustand/middleware";
import type { PropertyFilters } from "@/types";

interface UIState {
  isMobileMenuOpen: boolean;
  isSplashDone: boolean;
  setMobileMenuOpen: (open: boolean) => void;
  setSplashDone: (done: boolean) => void;
}

interface SearchState {
  filters: PropertyFilters;
  searchQuery: string;
  setFilters: (filters: Partial<PropertyFilters>) => void;
  setSearchQuery: (q: string) => void;
  resetFilters: () => void;
}

interface FavoritesState {
  localFavorites: string[];
  toggleLocalFavorite: (propertyId: string) => void;
  isLocalFavorite: (propertyId: string) => boolean;
}

const defaultFilters: PropertyFilters = {
  sort: "newest",
};

export const useUIStore = create<UIState>((set) => ({
  isMobileMenuOpen: false,
  isSplashDone: false,
  setMobileMenuOpen: (open) => set({ isMobileMenuOpen: open }),
  setSplashDone: (done) => set({ isSplashDone: done }),
}));

export const useSearchStore = create<SearchState>((set) => ({
  filters: defaultFilters,
  searchQuery: "",
  setFilters: (newFilters) =>
    set((state) => ({ filters: { ...state.filters, ...newFilters } })),
  setSearchQuery: (q) => set({ searchQuery: q }),
  resetFilters: () => set({ filters: defaultFilters, searchQuery: "" }),
}));

export const useFavoritesStore = create<FavoritesState>()(
  persist(
    (set, get) => ({
      localFavorites: [],
      toggleLocalFavorite: (id) =>
        set((state) => ({
          localFavorites: state.localFavorites.includes(id)
            ? state.localFavorites.filter((f) => f !== id)
            : [...state.localFavorites, id],
        })),
      isLocalFavorite: (id) => get().localFavorites.includes(id),
    }),
    { name: "optima-favorites" }
  )
);
