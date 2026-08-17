import React, { useState, useEffect } from 'react';
import { Link, useLocation } from 'react-router-dom';
import { ShoppingBag, User, Search, Menu, X } from 'lucide-react';
import { useCart } from '../../context/CartContext';

const Header = () => {
  const [isScrolled, setIsScrolled] = useState(false);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const { cartCount, setIsCartOpen } = useCart();
  const location = useLocation();

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 20);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  // Close mobile menu on route change
  useEffect(() => {
    setIsMobileMenuOpen(false);
  }, [location]);

  return (
    <header 
      className={`sticky top-0 z-40 w-full transition-all duration-300 ${
        isScrolled ? 'bg-makzen-cream shadow-sm py-3' : 'bg-transparent py-5'
      }`}
    >
      <div className="container mx-auto px-4 md:px-8 flex items-center justify-between">
        
        {/* Mobile Menu Button */}
        <button 
          className="md:hidden text-makzen-charcoal"
          onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
        >
          {isMobileMenuOpen ? <X size={24} /> : <Menu size={24} />}
        </button>

        {/* Logo */}
        <Link to="/" className="flex items-center">
          <img 
            src="/src/assets/images/logo.jpeg" 
            alt="Makzen Logo" 
            className="h-12 w-auto object-contain"
            onError={(e) => { 
              e.target.style.display = 'none'; 
              e.target.nextSibling.style.display = 'block'; 
            }}
          />
          <span className="text-2xl md:text-3xl font-heading font-bold text-makzen-green tracking-tight" style={{ display: 'none' }}>
            MAKZEN
          </span>
        </Link>

        {/* Desktop Navigation */}
        <nav className="hidden md:flex items-center space-x-8">
          <Link to="/" className="text-sm font-medium hover:text-makzen-saffron transition-colors">Home</Link>
          <Link to="/shop" className="text-sm font-medium hover:text-makzen-saffron transition-colors">Shop</Link>
          <Link to="/about" className="text-sm font-medium hover:text-makzen-saffron transition-colors">Our Story</Link>
          <Link to="/about#why" className="text-sm font-medium hover:text-makzen-saffron transition-colors">Why Makzen</Link>
          <Link to="/contact" className="text-sm font-medium hover:text-makzen-saffron transition-colors">Contact</Link>
        </nav>

        {/* Icons */}
        <div className="flex items-center space-x-4 md:space-x-6">
          <button className="hidden md:block text-makzen-charcoal hover:text-makzen-saffron transition-colors">
            <Search size={20} />
          </button>
          <button className="hidden md:block text-makzen-charcoal hover:text-makzen-saffron transition-colors">
            <User size={20} />
          </button>
          <button 
            className="text-makzen-charcoal hover:text-makzen-saffron transition-colors relative"
            onClick={() => setIsCartOpen(true)}
          >
            <ShoppingBag size={20} />
            {cartCount > 0 && (
              <span className="absolute -top-2 -right-2 bg-makzen-saffron text-white text-[10px] font-bold h-4 w-4 rounded-full flex items-center justify-center">
                {cartCount}
              </span>
            )}
          </button>
        </div>
      </div>

      {/* Mobile Menu */}
      {isMobileMenuOpen && (
        <div className="md:hidden absolute top-full left-0 w-full bg-makzen-cream shadow-md py-4 px-4 flex flex-col space-y-4 border-t border-makzen-beige">
          <Link to="/" className="text-lg font-medium">Home</Link>
          <Link to="/shop" className="text-lg font-medium">Shop</Link>
          <Link to="/about" className="text-lg font-medium">Our Story</Link>
          <Link to="/contact" className="text-lg font-medium">Contact</Link>
        </div>
      )}
    </header>
  );
};

export default Header;
