'use client';

import {
    type PropsWithChildren,
    useCallback,
    useEffect,
    useMemo,
    useState,
    useSyncExternalStore,
} from 'react';

import { CartContext, type CartContextValue } from '@/d-shared/cart/cartContext';
import {
    addCartItem,
    type CartItem,
    decrementCartItem,
    setCartItemQuantity,
} from '@/d-shared/cart/cartItems';
import { getStoredCartItems, saveCartItems } from '@/d-shared/cart/cartStorage';

const DEFAULT_ITEM_QUANTITY = 1;

const getHydratedSnapshot = () => true;
const getServerSnapshot = () => false;
const subscribeToHydration = () => () => undefined;

const CartProvider = ({ children }: PropsWithChildren) => {
    const [items, setItems] = useState<CartItem[]>(getStoredCartItems);
    const isHydrated = useSyncExternalStore(
        subscribeToHydration,
        getHydratedSnapshot,
        getServerSnapshot,
    );

    useEffect(() => {
        if (isHydrated) saveCartItems(items);
    }, [isHydrated, items]);

    const addItem = useCallback((productId: number, quantity = DEFAULT_ITEM_QUANTITY) => {
        setItems((current) => addCartItem(current, productId, quantity));
    }, []);

    const setItemQuantity = useCallback((productId: number, quantity: number) => {
        setItems((current) => setCartItemQuantity(current, productId, quantity));
    }, []);

    const removeItem = useCallback(
        (productId: number) => {
            setItemQuantity(productId, 0);
        },
        [setItemQuantity],
    );

    const decrementItem = useCallback((productId: number) => {
        setItems((current) => decrementCartItem(current, productId));
    }, []);

    const clearCart = useCallback(() => {
        setItems([]);
    }, []);

    const visibleItems = useMemo(() => (isHydrated ? items : []), [isHydrated, items]);
    const totalQuantity = useMemo(
        () => visibleItems.reduce((total, item) => total + item.quantity, 0),
        [visibleItems],
    );
    const cartContextValue = useMemo<CartContextValue>(
        () => ({
            addItem,
            clearCart,
            decrementItem,
            incrementItem: addItem,
            isHydrated,
            items: visibleItems,
            removeItem,
            setItemQuantity,
            totalQuantity,
        }),
        [
            addItem,
            clearCart,
            decrementItem,
            isHydrated,
            removeItem,
            setItemQuantity,
            totalQuantity,
            visibleItems,
        ],
    );

    return <CartContext.Provider value={cartContextValue}>{children}</CartContext.Provider>;
};

export default CartProvider;
