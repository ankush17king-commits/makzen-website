import React, { useEffect, useState } from 'react';
import { useLocation } from 'react-router-dom';
import { useCart } from '../context/CartContext';
import { products } from '../data/products';
import { Heart, Filter } from 'lucide-react';
import { motion } from 'framer-motion';

const Shop = () => {
  const { addToCart } = useCart();
  const location = useLocation();
  const [activeCategory, setActiveCategory] = useState('All');
  
  // Extract category from URL if present
  useEffect(() => {
    const params = new URLSearchParams(location.search);
    const category = params.get('category');
    if (category) {
      setActiveCategory(category);
    }
    window.scrollTo(0, 0);
  }, [location]);

  const categories = ['All', 'Cheesy', 'Spicy', 'Fresh', 'Classic'];

  const filteredProducts = activeCategory === 'All' 
    ? products 
    : products.filter(p => p.category === activeCategory);

  return (
    <div className="min-h-screen bg-makzen-cream pt-10 pb-24">
      <div className="container mx-auto px-4 md:px-8">
        
        {/* Header */}
        <div className="text-center mb-12">
          <h1 className="text-4xl md:text-5xl font-heading font-bold text-makzen-charcoal mb-4">
            SHOP MAKHANA
          </h1>
          <p className="text-lg text-makzen-charcoal/70 max-w-xl mx-auto">
            Bold flavours. Serious crunch. Find your new favourite snack.
          </p>
        </div>

        {/* Filters */}
        <div className="flex flex-col md:flex-row justify-between items-center mb-12 gap-6">
          <div className="flex flex-wrap justify-center gap-2">
            {categories.map(cat => (
              <button
                key={cat}
                onClick={() => setActiveCategory(cat)}
                className={`px-6 py-2 rounded-full text-sm font-bold transition-all duration-300 ${
                  activeCategory === cat 
                    ? 'bg-makzen-charcoal text-white shadow-md' 
                    : 'bg-white text-makzen-charcoal hover:bg-makzen-beige border border-makzen-beige'
                }`}
              >
                {cat}
              </button>
            ))}
          </div>
          
          <button className="flex items-center gap-2 text-sm font-bold text-makzen-charcoal bg-white px-6 py-2 rounded-full border border-makzen-beige hover:bg-makzen-beige transition-colors">
            <Filter size={16} /> Sort by: Recommended
          </button>
        </div>

        {/* Product Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-8">
          {filteredProducts.map((product, index) => (
            <motion.div 
              key={product.id}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: index * 0.05, duration: 0.4 }}
              className="group flex flex-col bg-white rounded-2xl p-4 shadow-sm border border-makzen-beige hover:shadow-xl transition-shadow duration-300"
            >
              {/* Image Container */}
              <div className={`relative w-full aspect-[4/5] rounded-xl ${product.imageColor} mb-6 overflow-hidden flex items-center justify-center p-8`}>
                
                {product.tags.includes('Bestseller') && (
                  <div className="absolute top-4 left-4 bg-white px-3 py-1 text-xs font-bold uppercase tracking-wider rounded shadow-sm z-10 text-makzen-charcoal">
                    Bestseller
                  </div>
                )}
                
                <button className="absolute top-4 right-4 z-10 p-2 bg-white/50 backdrop-blur-sm hover:bg-white rounded-full transition-colors text-makzen-charcoal">
                  <Heart size={18} />
                </button>

                {/* Real Image or Placeholder */}
                {product.image ? (
                  <img 
                    src={product.image} 
                    alt={product.name} 
                    className="w-full h-full object-contain transform transition-transform duration-500 group-hover:scale-110 drop-shadow-2xl"
                    onError={(e) => { e.target.style.display = 'none'; e.target.nextSibling.style.display = 'block'; }}
                  />
                ) : null}
                <div className="text-white text-center transform transition-transform duration-500 group-hover:scale-110" style={{ display: product.image ? 'none' : 'block' }}>
                  <h3 className="font-heading text-3xl font-bold">Makzen</h3>
                  <p className="text-sm font-bold uppercase tracking-widest mt-2">{product.name}</p>
                </div>
              </div>

              {/* Product Info */}
              <div className="flex-1 flex flex-col px-2 pb-2">
                <div className="flex justify-between items-start mb-2">
                  <h3 className="font-bold text-xl font-heading">{product.name}</h3>
                  <div className="flex items-center gap-1 text-xs font-bold text-makzen-charcoal/70">
                    ★ {product.rating} ({product.reviews})
                  </div>
                </div>
                
                <p className="text-sm text-makzen-charcoal/70 mb-4 flex-1 line-clamp-2">
                  {product.description}
                </p>

                <div className="flex items-center gap-3 mb-6">
                  <span className="font-bold text-lg text-makzen-orange">₹{product.price}</span>
                  {product.originalPrice && (
                    <span className="text-sm text-makzen-charcoal/40 line-through">₹{product.originalPrice}</span>
                  )}
                </div>

                <button 
                  onClick={() => addToCart(product)}
                  className="w-full bg-makzen-green hover:bg-opacity-90 text-white py-3 rounded font-bold tracking-wide transition-colors shadow-md shadow-makzen-green/10"
                >
                  ADD TO CART
                </button>
              </div>
            </motion.div>
          ))}
        </div>
        
        {filteredProducts.length === 0 && (
          <div className="text-center py-20 text-makzen-charcoal/60">
            <h3 className="text-2xl font-bold mb-2">No products found</h3>
            <p>Try changing your category filter.</p>
          </div>
        )}

      </div>
    </div>
  );
};

export default Shop;
