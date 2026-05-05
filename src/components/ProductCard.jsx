import React, { useState } from 'react';
import { Link, useNavigate, useLocation } from 'react-router-dom';
import { IMG_URL } from '../utils/api';
import { Heart } from 'lucide-react';
import { useWishlist } from '../context/WishlistContext';
import { useUserAuth } from '../context/UserAuthContext';
import { motion, AnimatePresence } from 'framer-motion';

const ProductCard = ({ product }) => {
  const { toggleWishlist, isInWishlist } = useWishlist();
  const { user } = useUserAuth();
  const navigate = useNavigate();
  const location = useLocation();
  const [toastMessage, setToastMessage] = useState(null);

  const inWishlist = isInWishlist(product._id || product.id);

  const handleWishlistClick = (e) => {
    e.preventDefault();
    e.stopPropagation();

    if (!user) {
      navigate('/login', {
        state: {
          from: location,
          message: "Please login to save items to wishlist"
        }
      });
      return;
    }

    toggleWishlist(product).then(isNowAdded => {
      if (isNowAdded) {
        setToastMessage("Added to Wishlist");
      } else {
        setToastMessage("Removed from Wishlist");
      }
      setTimeout(() => setToastMessage(null), 3000);
    });
  };

  return (
    <div className="card overflow-hidden group">
      <div className="relative h-64 overflow-hidden bg-gray-100">
        <img
          src={product.image ? (product.image.startsWith('http') ? product.image : `${IMG_URL}${product.image}`) : 'https://placehold.co/400x300/f3f4f6/374151?text=Hardware+Product'}
          alt={product.name}

          loading="lazy"
          className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-110"
        />

        <button
          onClick={handleWishlistClick}
          className={`absolute top-4 right-4 p-2.5 rounded-full backdrop-blur-md transition-all shadow-xl group/btn ${inWishlist ? 'bg-pink-50 border border-pink-100' : 'bg-white/80 border border-white hover:bg-white'} z-20`}
        >
          <motion.div whileTap={{ scale: 0.8 }}>
            <Heart
              size={18}
              className={`transition-colors ${inWishlist ? 'fill-pink-500 text-pink-500' : 'text-gray-400 group-hover/btn:text-pink-400'}`}
            />
          </motion.div>
        </button>
      </div>

      <div className="p-6">
        <Link to={`/product/${product._id}`}>
          <h3 className="text-xl font-bold text-secondary mb-2 hover:text-primary transition-colors cursor-pointer">{product.name}</h3>
        </Link>
        <p className="text-gray-500 text-sm mb-4 line-clamp-2">{product.description}</p>

        <div className="flex items-center justify-between mt-6">
          <div className="flex flex-col">
            {product.price && <span className="text-lg font-bold text-primary">₹{product.price.toString().replace('₹', '')}</span>}

          </div>
          <Link
            to={`/product/${product._id}`}
            className="btn-primary px-6 py-2 rounded-xl text-sm italic font-bold transform hover:scale-105 transition-all shadow-lg shadow-primary/20"
          >
            Order Now
          </Link>
        </div>
      </div>

      {/* Toast Overlay */}
      <AnimatePresence>
        {toastMessage && (
          <motion.div
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.95 }}
            className="fixed bottom-6 left-1/2 -translate-x-1/2 z-[200] bg-gray-900 border border-gray-800 text-white px-6 py-3 rounded-2xl shadow-2xl flex items-center shadow-black/50"
          >
            <p className="font-bold text-sm italic whitespace-nowrap">{toastMessage}</p>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
};

export default ProductCard;
