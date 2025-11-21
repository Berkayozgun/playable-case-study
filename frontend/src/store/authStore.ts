import { create } from 'zustand';
import { login, register, logout } from '../services/authService';

interface User {
    _id: string;
    name: string;
    email: string;
    role: 'customer' | 'admin';
    token: string;
}

interface AuthState {
    user: User | null;
    isAuthenticated: boolean;
    isLoading: boolean;
    error: string | null;
    login: (userData: any) => Promise<void>;
    register: (userData: any) => Promise<void>;
    logout: () => void;
    checkAuth: () => void;
}

export const useAuthStore = create<AuthState>((set) => ({
    user: null,
    isAuthenticated: false,
    isLoading: false,
    error: null,

    login: async (userData) => {
        set({ isLoading: true, error: null });
        try {
            const data = await login(userData);
            set({ user: data, isAuthenticated: true, isLoading: false });
        } catch (error: any) {
            set({
                isLoading: false,
                error: error.response?.data?.message || 'Login failed'
            });
            throw error;
        }
    },

    register: async (userData) => {
        set({ isLoading: true, error: null });
        try {
            const data = await register(userData);
            set({ user: data, isAuthenticated: true, isLoading: false });
        } catch (error: any) {
            set({
                isLoading: false,
                error: error.response?.data?.message || 'Registration failed'
            });
            throw error;
        }
    },

    logout: () => {
        logout();
        set({ user: null, isAuthenticated: false });
    },

    checkAuth: () => {
        const userStr = localStorage.getItem('user');
        const token = localStorage.getItem('token');
        if (userStr && token) {
            const user = JSON.parse(userStr);
            set({ user: { ...user, token }, isAuthenticated: true });
        }
    },
}));
