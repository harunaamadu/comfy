import { create } from 'zustand';
import { persist } from 'zustand/middleware';

interface UIStore {
  isSearchOpen: boolean;
  setIsSearchOpen: (isOpen: boolean) => void;
  isMobileMenuOpen: boolean;
  setIsMobileMenuOpen: (isOpen: boolean) => void;
  isFiltersOpen: boolean;
  setIsFiltersOpen: (isOpen: boolean) => void;
  isSidebarOpen: boolean;
  setIsSidebarOpen: (isOpen: boolean) => void;
  theme: 'light' | 'dark' | 'system';
  setTheme: (theme: 'light' | 'dark' | 'system') => void;
  recentSearches: string[];
  addRecentSearch: (search: string) => void;
  clearRecentSearches: () => void;
}

export const useUIStore = create<UIStore>()(
  persist(
    (set) => ({
      isSearchOpen: false,
      setIsSearchOpen: (isOpen) => set({ isSearchOpen: isOpen }),
      isMobileMenuOpen: false,
      setIsMobileMenuOpen: (isOpen) => set({ isMobileMenuOpen: isOpen }),
      isFiltersOpen: false,
      setIsFiltersOpen: (isOpen) => set({ isFiltersOpen: isOpen }),
      isSidebarOpen: false,
      setIsSidebarOpen: (isOpen) => set({ isSidebarOpen: isOpen }),
      theme: 'system',
      setTheme: (theme) => set({ theme }),
      recentSearches: [],
      addRecentSearch: (search) =>
        set((state) => ({
          recentSearches: [
            search,
            ...state.recentSearches.filter((s) => s !== search),
          ].slice(0, 5),
        })),
      clearRecentSearches: () => set({ recentSearches: [] }),
    }),
    {
      name: 'ui-storage',
      partialize: (state) => ({
        theme: state.theme,
        recentSearches: state.recentSearches,
      }),
    }
  )
);