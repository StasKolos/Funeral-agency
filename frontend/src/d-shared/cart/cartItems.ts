export const MAX_CART_ITEM_QUANTITY = 99;

export type CartItem = {
    productId: number;
    quantity: number;
};

export const isPositiveInteger = (value: unknown): value is number =>
    typeof value === 'number' && Number.isSafeInteger(value) && value > 0;

export const setCartItemQuantity = (items: CartItem[], productId: number, quantity: number) => {
    if (!isPositiveInteger(productId) || !Number.isSafeInteger(quantity)) return items;
    if (quantity <= 0) return items.filter((item) => item.productId !== productId);

    return items.map((item) =>
        item.productId === productId
            ? { ...item, quantity: Math.min(quantity, MAX_CART_ITEM_QUANTITY) }
            : item,
    );
};

export const addCartItem = (items: CartItem[], productId: number, quantity: number) => {
    if (!isPositiveInteger(productId) || !isPositiveInteger(quantity)) return items;

    const existing = items.find((item) => item.productId === productId);
    const nextQuantity = Math.min((existing?.quantity ?? 0) + quantity, MAX_CART_ITEM_QUANTITY);

    return existing
        ? setCartItemQuantity(items, productId, nextQuantity)
        : [...items, { productId, quantity: nextQuantity }];
};

export const decrementCartItem = (items: CartItem[], productId: number) => {
    const item = items.find((entry) => entry.productId === productId);

    return item ? setCartItemQuantity(items, productId, item.quantity - 1) : items;
};
