import React from 'react';
import { Link } from 'react-router-dom';
import { Camera, Video, MessageCircle } from 'lucide-react';

const Footer = () => {
  return (
    <footer className="bg-makzen-green text-makzen-cream pt-16 pb-8">
      <div className="container mx-auto px-4 md:px-8">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-5 gap-10 lg:gap-8 mb-16">
          
          {/* Brand Column */}
          <div className="lg:col-span-2">
            <h2 className="text-3xl font-heading font-bold mb-4">MAKZEN</h2>
            <p className="text-makzen-beige/80 mb-6 max-w-xs">
              Crunch better. Snack happier. Premium roasted makhana made for smarter everyday snacking.
            </p>
            <div className="flex space-x-4">
              <a href="#" className="w-10 h-10 rounded-full border border-makzen-beige/30 flex items-center justify-center hover:bg-makzen-saffron hover:border-makzen-saffron transition-colors">
                <Camera size={18} />
              </a>
              <a href="#" className="w-10 h-10 rounded-full border border-makzen-beige/30 flex items-center justify-center hover:bg-makzen-saffron hover:border-makzen-saffron transition-colors">
                <Video size={18} />
              </a>
              <a href="#" className="w-10 h-10 rounded-full border border-makzen-beige/30 flex items-center justify-center hover:bg-makzen-saffron hover:border-makzen-saffron transition-colors">
                <MessageCircle size={18} />
              </a>
            </div>
          </div>

          {/* Links Columns */}
          <div>
            <h4 className="font-bold mb-4 tracking-wider text-sm uppercase">Shop</h4>
            <ul className="space-y-3">
              <li><Link to="/shop" className="text-makzen-beige/80 hover:text-white transition-colors text-sm">All Products</Link></li>
              <li><Link to="/shop" className="text-makzen-beige/80 hover:text-white transition-colors text-sm">Bestsellers</Link></li>
              <li><Link to="/shop" className="text-makzen-beige/80 hover:text-white transition-colors text-sm">Combos</Link></li>
              <li><Link to="/shop" className="text-makzen-beige/80 hover:text-white transition-colors text-sm">New Launches</Link></li>
            </ul>
          </div>

          <div>
            <h4 className="font-bold mb-4 tracking-wider text-sm uppercase">About</h4>
            <ul className="space-y-3">
              <li><Link to="/about" className="text-makzen-beige/80 hover:text-white transition-colors text-sm">Our Story</Link></li>
              <li><Link to="/about#why" className="text-makzen-beige/80 hover:text-white transition-colors text-sm">Why Makzen</Link></li>
              <li><Link to="/contact" className="text-makzen-beige/80 hover:text-white transition-colors text-sm">Contact Us</Link></li>
            </ul>
          </div>

          <div>
            <h4 className="font-bold mb-4 tracking-wider text-sm uppercase">Help</h4>
            <ul className="space-y-3">
              <li><Link to="/faq" className="text-makzen-beige/80 hover:text-white transition-colors text-sm">FAQ</Link></li>
              <li><Link to="/shipping" className="text-makzen-beige/80 hover:text-white transition-colors text-sm">Shipping</Link></li>
              <li><Link to="/returns" className="text-makzen-beige/80 hover:text-white transition-colors text-sm">Returns</Link></li>
              <li><Link to="/track" className="text-makzen-beige/80 hover:text-white transition-colors text-sm">Track Order</Link></li>
            </ul>
          </div>
        </div>

        <div className="border-t border-makzen-beige/20 pt-8 flex flex-col md:flex-row justify-between items-center text-xs text-makzen-beige/60">
          <p>&copy; 2026 Makzen. All rights reserved.</p>
          <div className="flex space-x-6 mt-4 md:mt-0">
            <Link to="/privacy" className="hover:text-white transition-colors">Privacy Policy</Link>
            <Link to="/terms" className="hover:text-white transition-colors">Terms & Conditions</Link>
            <Link to="/refund" className="hover:text-white transition-colors">Refund Policy</Link>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
