'use client';

import { createContext, useContext } from 'react';

import type { CartItem } from './cartItems';

export type CartContextValue = {
    addItem: (productId: number, quantity?: number) => void;
    clearCart: () => void;
    decrementItem: (productId: number) => void;
    incrementItem: (productId: number) => void;
    isHydrated: boolean;
    items: CartItem[];
    removeItem: (productId: number) => void;
    setItemQuantity: (productId: number, quantity: number) => void;
    totalQuantity: number;
};

export const CartContext = createContext<CartContextValue | undefined>(undefined);

export const useCart = () => {
    const cartContext = useContext(CartContext);

    if (!cartContext) {
        throw new Error('useCart must be used within CartProvider');
    }

    return cartContext;
};
