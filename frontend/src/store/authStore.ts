import { create } from "zustand";
import api from "../api/axios";
import type { User } from "../types";

interface AuthState {
  user: User | null;
  isAuthenticated: boolean;
  loading: boolean;

  login: (email: string, password: string) => Promise<void>;

  register: (
    username: string,
    email: string,
    phone: string,
    password: string
  ) => Promise<void>;

  fetchProfile: () => Promise<void>;

  logout: () => Promise<void>;
}

export const useAuthStore = create<AuthState>((set) => ({
  user: null,
  isAuthenticated: false,
  loading: false,

  login: async (email, password) => {
    const response = await api.post("/accounts/login/", {
      email,
      password,
    });

    sessionStorage.setItem(
      "noir_access",
      response.data.access
    );

    sessionStorage.setItem(
      "noir_refresh",
      response.data.refresh
    );

    const profile = await api.get("/accounts/profile/");

    set({
      user: profile.data,
      isAuthenticated: true,
    });
  },

  register: async (username, email, phone, password) => {
    await api.post("/accounts/register/", {
      username,
      email,
      phone,
      password,
    });

    // Registration does not automatically log the user in.
  },

  fetchProfile: async () => {
    const token = sessionStorage.getItem("noir_access");

    if (!token) return;

    set({ loading: true });

    try {
      const response = await api.get("/accounts/profile/");

      set({
        user: response.data,
        isAuthenticated: true,
        loading: false,
      });

    } catch {
      set({
        user: null,
        isAuthenticated: false,
        loading: false,
      });
    }
  },

  logout: async () => {
    const refresh = sessionStorage.getItem("noir_refresh");

    try {
      if (refresh) {
        await api.post("/accounts/logout/", { refresh });
      }
    } finally {
      sessionStorage.removeItem("noir_access");
      sessionStorage.removeItem("noir_refresh");

      set({
        user: null,
        isAuthenticated: false,
      });
    }
  },
}));