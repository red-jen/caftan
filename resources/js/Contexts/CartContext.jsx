import React, { createContext, useContext, useReducer, useEffect } from 'react';

const CartContext = createContext();

const cartReducer = (state, action) => {
    switch (action.type) {
        case 'ADD_ITEM':
            const existingItem = state.items.find(
                item => item.id === action.payload.id && 
                        item.size === action.payload.size && 
                        item.color === action.payload.color &&
                        item.type === action.payload.type
            );

            if (existingItem) {
                return {
                    ...state,
                    items: state.items.map(item =>
                        item.id === action.payload.id &&
                        item.size === action.payload.size &&
                        item.color === action.payload.color &&
                        item.type === action.payload.type
                            ? { ...item, quantity: item.quantity + action.payload.quantity }
                            : item
                    )
                };
            }

            return {
                ...state,
                items: [...state.items, { ...action.payload, cartId: Date.now() }]
            };

        case 'REMOVE_ITEM':
            return {
                ...state,
                items: state.items.filter(item => item.cartId !== action.payload.cartId)
            };

        case 'UPDATE_QUANTITY':
            return {
                ...state,
                items: state.items.map(item => {
                    if (item.cartId === action.payload.cartId) {
                        // Recalculate totalPrice when quantity changes
                        const newQuantity = action.payload.quantity;
                        const newTotalPrice = item.type === 'rent'
                            ? (item.rental_price * item.rentalDays)
                            : (item.price * newQuantity);
                        
                        return { 
                            ...item, 
                            quantity: newQuantity,
                            totalPrice: newTotalPrice
                        };
                    }
                    return item;
                })
            };

        case 'CLEAR_CART':
            return {
                ...state,
                items: []
            };

        case 'TOGGLE_WISHLIST':
            const isInWishlist = state.wishlist.some(item => item.id === action.payload.id);
            
            if (isInWishlist) {
                return {
                    ...state,
                    wishlist: state.wishlist.filter(item => item.id !== action.payload.id)
                };
            }

            return {
                ...state,
                wishlist: [...state.wishlist, action.payload]
            };

        case 'REMOVE_FROM_WISHLIST':
            return {
                ...state,
                wishlist: state.wishlist.filter(item => item.id !== action.payload.id)
            };

        case 'LOAD_CART':
            return action.payload;

        default:
            return state;
    }
};

const initialState = {
    items: [],
    wishlist: []
};

export function CartProvider({ children }) {
    const [state, dispatch] = useReducer(cartReducer, initialState);

    // Load cart from localStorage on mount
    useEffect(() => {
        const savedCart = localStorage.getItem('qeftan_cart');
        if (savedCart) {
            try {
                const parsedCart = JSON.parse(savedCart);
                dispatch({ type: 'LOAD_CART', payload: parsedCart });
            } catch (error) {
                console.error('Error loading cart from localStorage:', error);
            }
        }
    }, []);

    // Save cart to localStorage whenever it changes
    useEffect(() => {
        localStorage.setItem('qeftan_cart', JSON.stringify(state));
    }, [state]);

    const addToCart = (product, options = {}) => {
        const cartItem = {
            id: product.id,
            name: product.name,
            price: product.sale_price || product.price,
            rental_price: product.rental_price,
            image: product.main_image || (product.images && product.images[0]),
            main_image: product.main_image,
            size: options.size || '',
            color: options.color || '',
            quantity: options.quantity || 1,
            type: options.type || 'buy', // 'buy' or 'rent'
            rentalDays: options.rentalDays || 1,
            is_rental: product.is_rental,
            totalPrice: options.type === 'rent' 
                ? (product.rental_price * (options.rentalDays || 1))
                : ((product.sale_price || product.price) * (options.quantity || 1))
        };

        dispatch({ type: 'ADD_ITEM', payload: cartItem });
    };

    const removeFromCart = (cartId) => {
        dispatch({ type: 'REMOVE_ITEM', payload: { cartId } });
    };

    const updateQuantity = (cartId, quantity) => {
        if (quantity <= 0) {
            removeFromCart(cartId);
        } else {
            dispatch({ type: 'UPDATE_QUANTITY', payload: { cartId, quantity } });
        }
    };

    const clearCart = () => {
        dispatch({ type: 'CLEAR_CART' });
    };

    const toggleWishlist = (product) => {
        dispatch({ type: 'TOGGLE_WISHLIST', payload: product });
    };

    const removeFromWishlist = (productId) => {
        dispatch({ type: 'REMOVE_FROM_WISHLIST', payload: { id: productId } });
    };

    const getCartTotal = () => {
        return state.items.reduce((total, item) => total + item.totalPrice, 0);
    };

    const getCartItemsCount = () => {
        return state.items.reduce((total, item) => total + item.quantity, 0);
    };

    const isInWishlist = (productId) => {
        return state.wishlist.some(item => item.id === productId);
    };

    const value = {
        ...state,
        cart: state.items, // Alias items as cart for easier access
        addToCart,
        removeFromCart,
        updateQuantity,
        clearCart,
        toggleWishlist,
        removeFromWishlist,
        getCartTotal,
        getCartItemsCount,
        isInWishlist
    };

    return (
        <CartContext.Provider value={value}>
            {children}
        </CartContext.Provider>
    );
}

export function useCart() {
    const context = useContext(CartContext);
    if (!context) {
        throw new Error('useCart must be used within a CartProvider');
    }
    return context;
}

export default CartContext;
