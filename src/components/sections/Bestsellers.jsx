import React from 'react';
import { motion } from 'framer-motion';
import { useCart } from '../../context/CartContext';
import { Heart } from 'lucide-react';
import { products } from '../../data/products';

const Bestsellers = () => {
  const { addToCart } = useCart();
  const bestsellers = products.slice(0, 4);

  return (
    <section className="py-20 md:py-32 bg-makzen-cream">
      <div className="container mx-auto px-4 md:px-8">
        
        <div className="text-center mb-16">
          <h2 className="text-4xl md:text-5xl font-heading font-bold text-makzen-green mb-4">
            MEET YOUR NEW FAVOURITES
          </h2>
          <p className="text-lg text-makzen-charcoal/70 max-w-xl mx-auto">
            Bold flavours. Serious crunch.
          </p>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8">
          {bestsellers.map((product, index) => (
            <motion.div 
              key={product.id}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: index * 0.1, duration: 0.5 }}
              className="group flex flex-col"
            >
              {/* Image Container */}
              <div className={`relative w-full aspect-[4/5] rounded-xl ${product.imageColor} mb-6 overflow-hidden flex items-center justify-center p-8 transition-transform duration-500 group-hover:scale-[1.02]`}>
                
                {product.tags.includes('Bestseller') && (
                  <div className="absolute top-4 left-4 bg-white px-3 py-1 text-xs font-bold uppercase tracking-wider rounded shadow-sm z-10">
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
              <div className="flex-1 flex flex-col">
                <div className="flex justify-between items-start mb-2">
                  <h3 className="font-bold text-xl font-heading">{product.name}</h3>
                  <div className="flex items-center gap-1 bg-white px-2 py-1 rounded text-xs font-bold shadow-sm">
                    ★ {product.rating}
                  </div>
                </div>
                
                <p className="text-sm text-makzen-charcoal/70 mb-4 flex-1 line-clamp-2">
                  {product.description}
                </p>

                <div className="flex items-center gap-3 mb-6">
                  <span className="font-bold text-lg">₹{product.price}</span>
                  {product.originalPrice && (
                    <span className="text-sm text-makzen-charcoal/40 line-through">₹{product.originalPrice}</span>
                  )}
                </div>

                <button 
                  onClick={() => addToCart(product)}
                  className="w-full bg-makzen-charcoal hover:bg-makzen-orange text-white py-3 rounded font-bold tracking-wide transition-colors"
                >
                  ADD TO CART
                </button>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Bestsellers;
