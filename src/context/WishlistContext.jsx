import React, { createContext, useContext, useState, useEffect } from 'react';
import api from '../utils/api';
import { useUserAuth } from './UserAuthContext';

const WishlistContext = createContext();

export const useWishlist = () => useContext(WishlistContext);

export const WishlistProvider = ({ children }) => {
    const [wishlistProducts, setWishlistProducts] = useState([]);
    const [loading, setLoading] = useState(true);
    const { user } = useUserAuth();

    const fetchWishlist = async () => {
        if (!user) {
            setWishlistProducts([]);
            setLoading(false);
            return;
        }
        try {
            const { data } = await api.get('/wishlist');
            setWishlistProducts(data);
        } catch (error) {
            console.error('Error fetching wishlist:', error);
        } finally {
            setLoading(false);
        }
    };

    useEffect(() => {
        fetchWishlist();
    }, [user]);

    const addToWishlist = async (product) => {
        if (!user) return false;
        try {
            if (wishlistProducts.some(item => (item._id || item.id) === (product._id || product.id))) {
                return true; // Already added
            }
            // Optimistic update
            setWishlistProducts([...wishlistProducts, product]);
            await api.post('/wishlist/add', { productId: product._id || product.id });
            return true;
        } catch (error) {
            console.error('Error adding to wishlist:', error);
            fetchWishlist(); // Revert on failure
            return false;
        }
    };

    const removeFromWishlist = async (productId) => {
        if (!user) return false;
        try {
            // Optimistic update
            setWishlistProducts(wishlistProducts.filter(item => (item._id || item.id) !== productId));
            await api.delete(`/wishlist/remove/${productId}`);
            return true;
        } catch (error) {
            console.error('Error removing from wishlist:', error);
            fetchWishlist(); // Revert on failure
            return false;
        }
    };

    const toggleWishlist = async (product) => {
        const productId = product._id || product.id;
        if (wishlistProducts.some(p => (p._id || p.id) === productId)) {
            return await removeFromWishlist(productId);
        } else {
            return await addToWishlist(product);
        }
    };

    const isInWishlist = (productId) => {
        return wishlistProducts.some(p => (p._id || p.id) === productId);
    };

    return (
        <WishlistContext.Provider
            value={{
                wishlistProducts,
                addToWishlist,
                removeFromWishlist,
                toggleWishlist,
                isInWishlist,
                loading
            }}
        >
            {children}
        </WishlistContext.Provider>
    );
};
