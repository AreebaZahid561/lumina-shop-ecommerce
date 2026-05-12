import React from 'react';
import { Link } from 'react-router-dom';
import { Mail, Phone, MapPin, Share2, Camera, Video, MessageCircle } from 'lucide-react';

const Footer = () => {
  return (
    <footer className="bg-white border-t border-gray-100 pt-16 pb-8">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-12 mb-12">
          {/* Brand */}
          <div className="space-y-4">
            <Link to="/" className="text-2xl font-bold text-primary-600">Lumina<span className="text-gray-900">Shop</span></Link>
            <p className="text-gray-500 leading-relaxed">
              Premium products curated for your modern lifestyle. Quality and satisfaction guaranteed.
            </p>
            <div className="flex space-x-4">
              <a href="#" className="text-gray-400 hover:text-primary-600 transition-colors"><MessageCircle size={20} /></a>
              <a href="#" className="text-gray-400 hover:text-primary-600 transition-colors"><Share2 size={20} /></a>
              <a href="#" className="text-gray-400 hover:text-primary-600 transition-colors"><Camera size={20} /></a>
              <a href="#" className="text-gray-400 hover:text-primary-600 transition-colors"><Video size={20} /></a>
            </div>
          </div>

          {/* Quick Links */}
          <div>
            <h4 className="text-gray-900 font-bold mb-6">Quick Links</h4>
            <ul className="space-y-4">
              <li><Link to="/" className="text-gray-500 hover:text-primary-600 transition-colors">Home</Link></li>
              <li><Link to="/shop" className="text-gray-500 hover:text-primary-600 transition-colors">Shop</Link></li>
              <li><Link to="/about" className="text-gray-500 hover:text-primary-600 transition-colors">About Us</Link></li>
              <li><Link to="/contact" className="text-gray-500 hover:text-primary-600 transition-colors">Contact</Link></li>
            </ul>
          </div>

          {/* Categories */}
          <div>
            <h4 className="text-gray-900 font-bold mb-6">Customer Service</h4>
            <ul className="space-y-4">
              <li><a href="#" className="text-gray-500 hover:text-primary-600 transition-colors">Shipping Policy</a></li>
              <li><a href="#" className="text-gray-500 hover:text-primary-600 transition-colors">Returns & Refunds</a></li>
              <li><a href="#" className="text-gray-500 hover:text-primary-600 transition-colors">Terms of Service</a></li>
              <li><a href="#" className="text-gray-500 hover:text-primary-600 transition-colors">Privacy Policy</a></li>
            </ul>
          </div>

          {/* Contact Info */}
          <div>
            <h4 className="text-gray-900 font-bold mb-6">Contact Us</h4>
            <ul className="space-y-4">
              <li className="flex items-center gap-3 text-gray-500">
                <MapPin size={20} className="text-primary-600" />
                123 E-Commerce St, Tech City
              </li>
              <li className="flex items-center gap-3 text-gray-500">
                <Phone size={20} className="text-primary-600" />
                +1 (234) 567-890
              </li>
              <li className="flex items-center gap-3 text-gray-500">
                <Mail size={20} className="text-primary-600" />
                support@luminashop.com
              </li>
            </ul>
          </div>
        </div>

        <div className="border-t border-gray-100 pt-8 flex justify-center items-center">
          <p className="text-gray-500 text-sm font-medium">
            Made with ❤️ by Areeba
          </p>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
