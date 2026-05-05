import React, { createContext, useContext, useState, useEffect } from 'react';

const CartContext = createContext();

export const useCart = () => useContext(CartContext);

export const CartProvider = ({ children }) => {
    const [cart, setCart] = useState(() => {
        const savedCart = localStorage.getItem('herkrushna_cart');
        return savedCart ? JSON.parse(savedCart) : [];
    });

    useEffect(() => {
        localStorage.setItem('herkrushna_cart', JSON.stringify(cart));
    }, [cart]);

    const addToCart = (product, quantity = 1, notes = '') => {
        setCart(prevCart => {
            const existingItemIndex = prevCart.findIndex(item => item._id === product._id && item.notes === notes);
            if (existingItemIndex > -1) {
                const newCart = [...prevCart];
                newCart[existingItemIndex].quantity += quantity;
                return newCart;
            }
            return [...prevCart, { ...product, quantity, notes }];
        });
    };

    const removeFromCart = (productId, notes) => {
        setCart(prevCart => prevCart.filter(item => !(item._id === productId && item.notes === notes)));
    };

    const updateQuantity = (productId, notes, quantity) => {
        if (quantity < 1) return;
        setCart(prevCart => prevCart.map(item =>
            (item._id === productId && item.notes === notes) ? { ...item, quantity } : item
        ));
    };

    const clearCart = () => setCart([]);

    const getCartTotal = () => {
        return cart.reduce((total, item) => total + ((item.numericPrice || 0) * item.quantity), 0);
    };

    const getItemCount = () => {
        return cart.reduce((count, item) => count + item.quantity, 0);
    };

    return (
        <CartContext.Provider value={{
            cart,
            addToCart,
            removeFromCart,
            updateQuantity,
            clearCart,
            getCartTotal,
            getItemCount
        }}>
            {children}
        </CartContext.Provider>
    );
};
