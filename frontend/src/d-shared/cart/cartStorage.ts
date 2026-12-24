import { type CartItem, isPositiveInteger, MAX_CART_ITEM_QUANTITY } from './cartItems';

const CART_STORAGE_KEY = 'funeral-agency-cart-v1';

export const getStoredCartItems = (): CartItem[] => {
    if (typeof window === 'undefined') return [];

    try {
        const storedValue = window.localStorage.getItem(CART_STORAGE_KEY);
        if (!storedValue) return [];

        const parsedValue: unknown = JSON.parse(storedValue);

        if (!Array.isArray(parsedValue)) {
            return [];
        }

        const quantitiesByProductId = new Map<number, number>();

        parsedValue.forEach((storedItem: unknown) => {
            if (typeof storedItem !== 'object' || storedItem === null) {
                return;
            }

            const item = storedItem as Record<string, unknown>;
            const { productId, quantity } = item;

            if (!isPositiveInteger(productId) || !isPositiveInteger(quantity)) {
                return;
            }

            const currentQuantity = quantitiesByProductId.get(productId) ?? 0;

            quantitiesByProductId.set(
                productId,
                Math.min(currentQuantity + quantity, MAX_CART_ITEM_QUANTITY),
            );
        });

        return Array.from(quantitiesByProductId, ([productId, quantity]) => ({
            productId,
            quantity,
        }));
    } catch {
        return [];
    }
};

export const saveCartItems = (items: CartItem[]) => {
    try {
        window.localStorage.setItem(CART_STORAGE_KEY, JSON.stringify(items));
    } catch {
        // Keep the cart usable when the browser blocks storage.
    }
};
