import React from 'react';
import { motion } from 'framer-motion';
import { Link } from 'react-router-dom';

const Hero = () => {
  return (
    <section className="relative pt-12 pb-20 md:pt-20 md:pb-32 overflow-hidden">
      <div className="container mx-auto px-4 md:px-8">
        <div className="flex flex-col md:flex-row items-center">
          
          {/* Left Text Content */}
          <div className="w-full md:w-1/2 z-10 mb-12 md:mb-0">
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6 }}
            >
              <p className="text-makzen-orange font-bold tracking-widest text-sm uppercase mb-4">
                Premium Roasted Makhana
              </p>
              <h1 className="text-6xl md:text-7xl lg:text-8xl font-heading font-bold leading-none mb-6 text-makzen-green">
                CRUNCH<br/>
                <span className="text-makzen-saffron">THAT MAKES</span><br/>
                SENSE.
              </h1>
              <p className="text-lg md:text-xl text-makzen-charcoal/80 mb-8 max-w-md leading-relaxed">
                Light, crunchy and packed with flavour. Meet Makzen — roasted makhana made for smarter everyday snacking.
              </p>
              
              <div className="flex flex-col sm:flex-row gap-4">
                <Link to="/shop" className="bg-makzen-orange hover:bg-makzen-saffron text-white px-8 py-4 rounded font-bold tracking-wide transition-colors text-center shadow-lg shadow-makzen-orange/20">
                  SHOP MAKHANA
                </Link>
                <Link to="/about" className="bg-transparent border border-makzen-charcoal/20 hover:border-makzen-charcoal text-makzen-charcoal px-8 py-4 rounded font-bold tracking-wide transition-all text-center">
                  EXPLORE OUR STORY
                </Link>
              </div>
            </motion.div>
          </div>

          {/* Right Image Content */}
          <div className="w-full md:w-1/2 relative">
            <motion.div
              initial={{ opacity: 0, scale: 0.9 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ duration: 0.8, delay: 0.2 }}
              className="relative z-10 flex justify-center"
            >
              <div className="relative w-64 h-80 md:w-80 md:h-96 bg-makzen-orange rounded-2xl shadow-2xl flex items-center justify-center transform rotate-2 hover:rotate-0 transition-transform duration-500 overflow-hidden p-6">
                <img 
                  src="/src/assets/images/cheese-peri-peri.jpeg" 
                  alt="Cheese and Peri Peri Makhana" 
                  className="w-full h-full object-contain drop-shadow-2xl"
                  onError={(e) => { e.target.style.display = 'none'; e.target.nextSibling.style.display = 'block'; }}
                />
                <div className="text-white text-center" style={{ display: 'none' }}>
                  <h3 className="font-heading text-2xl font-bold">Makzen</h3>
                  <p className="text-sm font-bold uppercase tracking-widest mt-2">Cheese &<br/>Peri Peri</p>
                </div>
              </div>
              
              {/* Floating Badges */}
              <motion.div 
                animate={{ y: [0, -10, 0] }}
                transition={{ repeat: Infinity, duration: 3, ease: "easeInOut" }}
                className="absolute top-10 -left-6 bg-white px-4 py-2 rounded-full shadow-md text-xs font-bold text-makzen-orange"
              >
                ROASTED
              </motion.div>
              <motion.div 
                animate={{ y: [0, 10, 0] }}
                transition={{ repeat: Infinity, duration: 4, ease: "easeInOut" }}
                className="absolute bottom-20 -right-8 bg-white px-4 py-2 rounded-full shadow-md text-xs font-bold text-makzen-green"
              >
                CRUNCHY
              </motion.div>
              <motion.div 
                animate={{ y: [0, -8, 0] }}
                transition={{ repeat: Infinity, duration: 3.5, ease: "easeInOut" }}
                className="absolute -top-4 right-10 bg-white px-4 py-2 rounded-full shadow-md text-xs font-bold text-makzen-charcoal"
              >
                FLAVOURFUL
              </motion.div>

            </motion.div>
            
            {/* Background Blob */}
            <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[120%] h-[120%] bg-makzen-saffron/10 rounded-full blur-3xl -z-10"></div>
          </div>
          
        </div>
      </div>
    </section>
  );
};

export default Hero;
