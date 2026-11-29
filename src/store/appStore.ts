import { create } from 'zustand';
import { Gallery, User, UserPreferences, MapFilter } from '@/types';

interface AppStore {
  user: User | null;
  galleries: Gallery[];
  filters: MapFilter;
  selectedGallery: Gallery | null;
  loading: boolean;
  error: string | null;

  setUser: (user: User | null) => void;
  setGalleries: (galleries: Gallery[]) => void;
  setFilters: (filters: MapFilter) => void;
  setSelectedGallery: (gallery: Gallery | null) => void;
  setLoading: (loading: boolean) => void;
  setError: (error: string | null) => void;
  updateUserPreferences: (preferences: Partial<UserPreferences>) => void;
}

export const useAppStore = create<AppStore>((set) => ({
  user: null,
  galleries: [],
  filters: {},
  selectedGallery: null,
  loading: false,
  error: null,

  setUser: (user) => set({ user }),
  setGalleries: (galleries) => set({ galleries }),
  setFilters: (filters) => set({ filters }),
  setSelectedGallery: (gallery) => set({ selectedGallery: gallery }),
  setLoading: (loading) => set({ loading }),
  setError: (error) => set({ error }),
  updateUserPreferences: (preferences) =>
    set((state) => {
      if (!state.user) return {};
      return {
        user: {
          ...state.user,
          preferences: {
            artStyles: state.user.preferences?.artStyles || [],
            notificationsEnabled: state.user.preferences?.notificationsEnabled || false,
            ...state.user.preferences,
            ...preferences,
          },
        },
      };
    }),
}));
