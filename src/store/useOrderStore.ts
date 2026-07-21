import { create } from 'zustand';
import type { Order } from '../types';

interface OrderState {
    orders: Order[];
    currentOrder: Order | null;
    addOrder: (order: Order) => void;
    setCurrentOrder: (order: Order | null) => void;
}

export const useOrderStore = create<OrderState>((set) => ({
    orders: [],
    currentOrder: null,
    addOrder: (order) => set((state) => ({ 
        orders: [order, ...state.orders],
        currentOrder: order 
    })),
    setCurrentOrder: (order) => set({ currentOrder: order }),
}));
