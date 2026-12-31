import { create } from "zustand";

// Minimal app store. Add slices as your app grows. For persistence, wrap with
// zustand's persist middleware backed by AsyncStorage.
type User = { id: string; name: string; email: string };

type AppState = {
  user: User | null;
  setUser: (user: User | null) => void;
};

export const useAppStore = create<AppState>((set) => ({
  user: null,
  setUser: (user) => set({ user }),
}));
