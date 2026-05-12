import React from 'react';
import { Link } from 'react-router-dom';
import { ShoppingCart, Star, Eye } from 'lucide-react';
import { useCart } from '../context/CartContext';
import { motion } from 'framer-motion';

const ProductCard = ({ product }) => {
  const { addToCart } = useCart();

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      transition={{ duration: 0.5 }}
      className="card group"
    >
      <div className="relative aspect-square overflow-hidden bg-gray-100">
        <img
          src={product.image}
          alt={product.name}
          className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-110"
        />
        
        {/* Hover Actions */}
        <div className="absolute inset-0 bg-black/20 opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex items-center justify-center gap-4">
          <Link
            to={`/product/${product.id}`}
            className="p-3 bg-white text-gray-900 rounded-full hover:bg-primary-600 hover:text-white transition-all duration-300 transform translate-y-4 group-hover:translate-y-0"
          >
            <Eye size={20} />
          </Link>
          <button
            onClick={() => addToCart(product)}
            className="p-3 bg-white text-gray-900 rounded-full hover:bg-primary-600 hover:text-white transition-all duration-300 transform translate-y-4 group-hover:translate-y-0 delay-75"
          >
            <ShoppingCart size={20} />
          </button>
        </div>

        {/* Category Tag */}
        <div className="absolute top-4 left-4 bg-white/90 backdrop-blur-sm px-3 py-1 rounded-full text-xs font-semibold text-gray-700 shadow-sm">
          {product.category}
        </div>
      </div>

      <div className="p-5">
        <div className="flex items-center gap-1 text-yellow-400 mb-2">
          {[...Array(5)].map((_, i) => (
            <Star key={i} size={14} fill={i < Math.floor(product.rating) ? "currentColor" : "none"} />
          ))}
          <span className="text-xs text-gray-500 ml-1">({product.reviews})</span>
        </div>
        
        <Link to={`/product/${product.id}`}>
          <h3 className="text-lg font-bold text-gray-900 mb-2 group-hover:text-primary-600 transition-colors line-clamp-1">
            {product.name}
          </h3>
        </Link>
        
        <div className="flex items-center justify-between">
          <span className="text-xl font-bold text-primary-600">${product.price.toFixed(2)}</span>
          <button
            onClick={() => addToCart(product)}
            className="text-sm font-semibold text-gray-900 flex items-center gap-1 hover:text-primary-600 transition-colors"
          >
            <ShoppingCart size={16} /> Add
          </button>
        </div>
      </div>
    </motion.div>
  );
};

export default ProductCard;
