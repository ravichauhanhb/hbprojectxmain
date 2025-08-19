import { create } from "zustand";
import { persist, createJSONStorage, StateStorage } from "zustand/middleware";
import { User } from "../features/users/types/users";

type UserState = {
  user: User | null;
  isAuthenticated: boolean;
  setUser: (user: User | null) => void;
  login: (userData: User) => void;
  logout: () => void;
  checkAuth: () => boolean;
  token: string | null;
  setToken: (token: string | null) => void;
  refreshToken: string | null;
  setRefreshToken: (refreshToken: string | null) => void;
  csrfToken: string | null;
  setCsrfToken: (csrfToken: string | null) => void;
};

// Custom storage that handles clearing all storage on logout
const createCustomStorage = (): StateStorage => {
  const storage = {
    getItem: (name: string): string | null => {
      return localStorage.getItem(name);
    },
    setItem: (name: string, value: string): void => {
      localStorage.setItem(name, value);
    },
    removeItem: (name: string): void => {
      localStorage.removeItem(name);
    },
  };

  return storage;
};

export const useUserStore = create<UserState>()(
  persist(
    (set, get) => ({
      user: null,
      isAuthenticated: false,
      setUser: (user: User | null) => set({ user, isAuthenticated: !!user }),
      login: (userData: User) => {
        set({ user: userData, isAuthenticated: true });
      },
      logout: () => {
        // Clear all Zustand stores
        localStorage.clear();
        sessionStorage.clear();
        
        // Clear any other stored data
        const cookies = document.cookie.split(";");
        for (const cookie of cookies) {
          const eqPos = cookie.indexOf("=");
          const name = eqPos > -1 ? cookie.substr(0, eqPos).trim() : cookie.trim();
          // Skip httpOnly cookies which can't be cleared from JavaScript
          if (!name.startsWith("__Host-") && !name.startsWith("__Secure-")) {
            document.cookie = `${name}=;expires=Thu, 01 Jan 1970 00:00:00 GMT;path=/`;
          }
        }

        // Reset state
        set({
          user: null,
          isAuthenticated: false,
          token: null,
          refreshToken: null,
          csrfToken: null,
        });
      },
      checkAuth: () => {
        const { isAuthenticated } = get();
        return isAuthenticated;
      },
      token: null,
      setToken: (token: string | null) => set({ token }),
      refreshToken: null,
      setRefreshToken: (refreshToken: string | null) => set({ refreshToken }),
      csrfToken: null,
      setCsrfToken: (csrfToken: string | null) => set({ csrfToken }),
    }),
    {
      name: "user-storage",
      storage: createJSONStorage(createCustomStorage),
      partialize: (state) => ({
        user: state.user,
        isAuthenticated: state.isAuthenticated,
        token: state.token,
        refreshToken: state.refreshToken,
        csrfToken: state.csrfToken,
      }),
    }
  )
);

// Helper function to get the current user
export const getCurrentUser = (): User | null => {
  return useUserStore.getState().user;
};

// Helper function to check if user is authenticated
export const isUserAuthenticated = (): boolean => {
  return useUserStore.getState().isAuthenticated;
};

// Helper function to get the current token
export const getToken = (): string | null => {
  return useUserStore.getState().token;
};

// Helper function to get the current refresh token
export const getRefreshToken = (): string | null => {
  return useUserStore.getState().refreshToken;
};

// Helper function to get the current csrf token
export const getCsrfToken = (): string | null => {
  return useUserStore.getState().csrfToken;
};

// Helper function to set the current csrf token
export const setCsrfToken = (csrfToken: string | null): void => {
  useUserStore.getState().setCsrfToken(csrfToken);
};