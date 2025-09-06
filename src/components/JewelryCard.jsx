import React from 'react';
import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import { Heart, Star, Eye, ShoppingCart } from 'lucide-react';
import { toast } from 'react-hot-toast';
import { useCart } from '../contexts/CartContext.jsx';
import { useWishlist } from '../contexts/WishlistContext.jsx';

const JewelryCard = ({ jewelry }) => {
  const {
    _id,
    name,
    description,
    price,
    images,
    category,
    material,
    gender,
    featured,
    inStock
  } = jewelry;

  const mainImage = images?.[0]?.url || 'https://via.placeholder.com/300x300?text=No+Image';
  const { addItem } = useCart();
  const { items: wishlistItems, toggle: toggleWishlist } = useWishlist();
  const isWishlisted = wishlistItems?.some(p => p._id === _id);

  return (
    <motion.div
      whileHover={{ y: -5 }}
      className="bg-white rounded-xl shadow-lg hover:shadow-xl transition-all duration-300 overflow-hidden group"
    >
      {/* Image Container */}
      <div className="relative h-64 overflow-hidden">
        <img
          src={mainImage}
          alt={name}
          className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300"
        />
        
        {/* Overlay */}
        <div className="absolute inset-0 bg-black bg-opacity-0 group-hover:bg-opacity-20 transition-all duration-300"></div>
        
        {/* Badges */}
        <div className="absolute top-3 left-3 flex flex-col gap-2">
          {featured && (
            <span className="bg-yellow-500 text-white text-xs px-2 py-1 rounded-full font-medium">
              Featured
            </span>
          )}
          {!inStock && (
            <span className="bg-red-500 text-white text-xs px-2 py-1 rounded-full font-medium">
              Out of Stock
            </span>
          )}
        </div>
        
        {/* Quick Actions */}
        <div className="absolute top-3 right-3 flex flex-col gap-2 opacity-0 group-hover:opacity-100 transition-opacity duration-300">
          <button
            onClick={() => {
              toggleWishlist(jewelry);
              if (isWishlisted) {
                toast.success('Removed from wishlist');
              } else {
                toast.success('Added to wishlist');
              }
            }}
            className={`bg-white p-2 rounded-full hover:bg-gray-100 transition-colors ${isWishlisted ? 'text-red-500' : 'text-gray-700'}`}
            aria-label="Toggle wishlist"
            title={isWishlisted ? 'Remove from wishlist' : 'Add to wishlist'}
          >
            <Heart className="w-4 h-4" fill={isWishlisted ? 'currentColor' : 'none'} />
          </button>
          <Link
            to={`/jewelry/${_id}`}
            className="bg-white text-gray-700 p-2 rounded-full hover:bg-gray-100 transition-colors"
          >
            <Eye className="w-4 h-4" />
          </Link>
        </div>
        
        {/* Category Badge */}
        <div className="absolute bottom-3 left-3">
          <span className="bg-white bg-opacity-90 text-gray-800 text-xs px-2 py-1 rounded-full font-medium">
            {category}
          </span>
        </div>
      </div>

      {/* Content */}
      <div className="p-4">
        {/* Title and Price */}
        <div className="flex justify-between items-start mb-2">
          <h3 className="font-semibold text-gray-900 text-lg line-clamp-2 flex-1">
            {name}
          </h3>
          <div className="text-right ml-2">
            <p className="text-2xl font-bold text-yellow-600">
              ${price?.toLocaleString()}
            </p>
          </div>
        </div>

        {/* Description */}
        <p className="text-gray-600 text-sm mb-3 line-clamp-2">
          {description}
        </p>

        {/* Tags */}
        <div className="flex flex-wrap gap-1 mb-3">
          <span className="bg-blue-100 text-blue-800 text-xs px-2 py-1 rounded-full">
            {material}
          </span>
          <span className="bg-purple-100 text-purple-800 text-xs px-2 py-1 rounded-full">
            {gender}
          </span>
        </div>

        {/* Action Button */}
        {inStock ? (
          <div className="grid grid-cols-2 gap-2">
            <Link
              to={`/jewelry/${_id}`}
              className="py-2 px-4 rounded-lg font-medium text-center transition-colors bg-gray-100 text-gray-800 hover:bg-gray-200"
            >
              Details
            </Link>
            <button
              onClick={() => {
                addItem(jewelry, 1);
                toast.success('Added to cart');
              }}
              className="py-2 px-4 rounded-lg font-medium text-center transition-colors bg-yellow-600 text-white hover:bg-yellow-700 inline-flex items-center justify-center"
            >
              <ShoppingCart className="w-4 h-4 mr-2" /> Add
            </button>
          </div>
        ) : (
          <div className="w-full py-2 px-4 rounded-lg font-medium text-center bg-gray-300 text-gray-500 cursor-not-allowed">
            Out of Stock
          </div>
        )}
      </div>
    </motion.div>
  );
};

export default JewelryCard;
