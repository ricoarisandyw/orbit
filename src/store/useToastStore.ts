import { create } from 'zustand';

export interface Toast {
    id: number;
    message: string;
}

interface ToastState {
    toasts: Toast[];
    showToast: (message: string) => void;
    dismissToast: (id: number) => void;
}

let nextId = 1;

export const useToastStore = create<ToastState>((set) => ({
    toasts: [],

    showToast: (message) => {
        const id = nextId++;
        set((state) => ({ toasts: [...state.toasts, { id, message }] }));
        setTimeout(() => {
            set((state) => ({ toasts: state.toasts.filter((t) => t.id !== id) }));
        }, 2500);
    },

    dismissToast: (id) => {
        set((state) => ({ toasts: state.toasts.filter((t) => t.id !== id) }));
    },
}));
