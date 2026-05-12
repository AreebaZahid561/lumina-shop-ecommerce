import React, { useState, useEffect } from 'react';
import { useParams, useNavigate, Link } from 'react-router-dom';
import { products } from '../data/products';
import { useCart } from '../context/CartContext';
import { Star, ShoppingCart, ArrowLeft, Heart, Share2, ShieldCheck, Truck, RefreshCw } from 'lucide-react';
import Button from '../components/Button';
import ProductCard from '../components/ProductCard';
import { motion } from 'framer-motion';

const ProductDetails = () => {
  const { id } = useParams();
  const navigate = useNavigate();
  const { addToCart } = useCart();
  const [product, setProduct] = useState(null);
  const [quantity, setQuantity] = useState(1);
  const [activeTab, setActiveTab] = useState('description');

  useEffect(() => {
    const foundProduct = products.find((p) => p.id === parseInt(id));
    if (foundProduct) {
      setProduct(foundProduct);
      window.scrollTo(0, 0);
    } else {
      navigate('/shop');
    }
  }, [id, navigate]);

  if (!product) return null;

  const relatedProducts = products.filter(p => p.category === product.category && p.id !== product.id).slice(0, 4);

  return (
    <div className="py-12 bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Breadcrumbs */}
        <div className="mb-8 flex items-center gap-2 text-sm text-gray-500">
          <Link to="/" className="hover:text-primary-600">Home</Link>
          <span>/</span>
          <Link to="/shop" className="hover:text-primary-600">Shop</Link>
          <span>/</span>
          <span className="text-gray-900 font-medium">{product.name}</span>
        </div>

        {/* Main Product Section */}
        <div className="grid lg:grid-cols-2 gap-16 mb-20">
          {/* Image */}
          <motion.div
            initial={{ opacity: 0, x: -20 }}
            animate={{ opacity: 1, x: 0 }}
            className="relative"
          >
            <div className="aspect-square bg-gray-50 rounded-3xl overflow-hidden border border-gray-100">
              <img
                src={product.image}
                alt={product.name}
                className="w-full h-full object-cover"
              />
            </div>
            <button className="absolute top-6 right-6 p-3 bg-white shadow-md rounded-full text-gray-400 hover:text-red-500 transition-colors">
              <Heart size={20} />
            </button>
          </motion.div>

          {/* Info */}
          <motion.div
            initial={{ opacity: 0, x: 20 }}
            animate={{ opacity: 1, x: 0 }}
          >
            <span className="inline-block px-3 py-1 bg-primary-100 text-primary-600 rounded-full text-xs font-bold mb-4">
              {product.category}
            </span>
            <h1 className="text-4xl lg:text-5xl font-extrabold text-gray-900 mb-6">{product.name}</h1>
            
            <div className="flex items-center gap-6 mb-8">
              <div className="flex items-center gap-1 text-yellow-400">
                {[...Array(5)].map((_, i) => (
                  <Star key={i} size={20} fill={i < Math.floor(product.rating) ? "currentColor" : "none"} />
                ))}
                <span className="text-gray-900 font-bold ml-2">{product.rating}</span>
                <span className="text-gray-500 ml-1">({product.reviews} reviews)</span>
              </div>
              <span className="text-green-600 font-bold text-sm bg-green-50 px-3 py-1 rounded-full flex items-center gap-1">
                <span className="w-2 h-2 bg-green-600 rounded-full animate-pulse"></span>
                In Stock
              </span>
            </div>

            <div className="text-4xl font-extrabold text-primary-600 mb-8">
              ${product.price.toFixed(2)}
            </div>

            <p className="text-gray-600 text-lg leading-relaxed mb-10">
              {product.description}
            </p>

            <div className="flex flex-col sm:flex-row gap-6 mb-12">
              <div className="flex items-center border border-gray-200 rounded-xl p-1 bg-gray-50">
                <button
                  onClick={() => setQuantity(Math.max(1, quantity - 1))}
                  className="px-4 py-2 text-2xl font-bold hover:text-primary-600 transition-colors"
                >
                  -
                </button>
                <span className="w-12 text-center font-bold text-xl">{quantity}</span>
                <button
                  onClick={() => setQuantity(quantity + 1)}
                  className="px-4 py-2 text-2xl font-bold hover:text-primary-600 transition-colors"
                >
                  +
                </button>
              </div>
              <Button
                onClick={() => addToCart({ ...product, quantity })}
                className="flex-grow py-4 text-lg"
                icon={ShoppingCart}
              >
                Add to Cart
              </Button>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-3 gap-6 pt-8 border-t border-gray-100">
              <div className="flex items-center gap-3">
                <Truck className="text-primary-600" size={24} />
                <div className="text-xs">
                  <p className="font-bold text-gray-900">Free Delivery</p>
                  <p className="text-gray-500">Orders over $100</p>
                </div>
              </div>
              <div className="flex items-center gap-3">
                <ShieldCheck className="text-primary-600" size={24} />
                <div className="text-xs">
                  <p className="font-bold text-gray-900">2 Year Warranty</p>
                  <p className="text-gray-500">100% Guaranteed</p>
                </div>
              </div>
              <div className="flex items-center gap-3">
                <RefreshCw className="text-primary-600" size={24} />
                <div className="text-xs">
                  <p className="font-bold text-gray-900">30 Day Returns</p>
                  <p className="text-gray-500">Easy exchange</p>
                </div>
              </div>
            </div>
          </motion.div>
        </div>

        {/* Related Products */}
        <div className="border-t border-gray-100 pt-20">
          <h2 className="text-3xl font-extrabold text-gray-900 mb-12">Related Products</h2>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8">
            {relatedProducts.map((p) => (
              <ProductCard key={p.id} product={p} />
            ))}
          </div>
        </div>
      </div>
    </div>
  );
};

export default ProductDetails;
