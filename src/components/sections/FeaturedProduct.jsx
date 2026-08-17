import React from 'react';
import { motion } from 'framer-motion';
import { useCart } from '../../context/CartContext';
import { products } from '../../data/products';

const FeaturedProduct = () => {
  const { addToCart } = useCart();
  const product = products.find(p => p.id === 'cheese-peri-peri');

  return (
    <section className="py-24 bg-makzen-beige/30 overflow-hidden">
      <div className="container mx-auto px-4 md:px-8">
        <div className="flex flex-col md:flex-row items-center gap-12 lg:gap-24">
          
          {/* Left: Image */}
          <div className="w-full md:w-1/2 relative">
            <div className="aspect-[4/5] md:aspect-square bg-makzen-orange rounded-[2rem] flex items-center justify-center relative overflow-hidden shadow-xl p-8">
              {/* Real Image or Placeholder */}
              {product.image ? (
                <img 
                  src={product.image} 
                  alt={product.name} 
                  className="w-full h-full object-contain drop-shadow-2xl"
                  onError={(e) => { e.target.style.display = 'none'; e.target.nextSibling.style.display = 'block'; }}
                />
              ) : null}
              <div className="text-white text-center transform scale-150 opacity-90" style={{ display: product.image ? 'none' : 'block' }}>
                <h3 className="font-heading text-4xl font-bold mb-2">Makzen</h3>
                <p className="text-lg font-bold uppercase tracking-widest">Cheese &<br/>Peri Peri</p>
              </div>
            </div>
          </div>

          {/* Right: Content */}
          <div className="w-full md:w-1/2">
            <div className="max-w-xl">
              <h2 className="text-4xl md:text-5xl lg:text-6xl font-heading font-bold mb-6 leading-tight">
                THE ONE THAT<br/>
                <span className="text-makzen-orange">STARTED IT ALL.</span>
              </h2>
              
              <p className="text-xl font-medium text-makzen-charcoal mb-4">
                "Cheesy. Spicy. Ridiculously crunchy."
              </p>
              
              <p className="text-makzen-charcoal/70 text-lg mb-8 leading-relaxed">
                Our signature roasted makhana combines creamy cheese flavour with a bold peri-peri kick — giving your snack time a serious upgrade.
              </p>
              
              <div className="flex items-center gap-4 mb-8">
                <div className="flex text-makzen-saffron">
                  ★★★★★
                </div>
                <span className="text-sm font-medium">4.8/5 from snack lovers</span>
              </div>

              <div className="text-3xl font-bold mb-10">
                ₹{product.price}
              </div>

              <div className="flex flex-col sm:flex-row gap-4">
                <button 
                  onClick={() => addToCart(product)}
                  className="bg-transparent border-2 border-makzen-charcoal text-makzen-charcoal hover:bg-makzen-charcoal hover:text-white px-8 py-4 rounded font-bold tracking-wide transition-colors text-center"
                >
                  ADD TO CART
                </button>
                <button 
                  onClick={() => {
                    addToCart(product);
                    // checkout logic
                  }}
                  className="bg-makzen-green hover:bg-opacity-90 text-white px-8 py-4 rounded font-bold tracking-wide transition-colors text-center shadow-lg shadow-makzen-green/20"
                >
                  BUY IT NOW
                </button>
              </div>
            </div>
          </div>

        </div>
      </div>
    </section>
  );
};

export default FeaturedProduct;
