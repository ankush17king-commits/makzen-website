import React from 'react';
import { Camera } from 'lucide-react';

const InstagramGrid = () => {
  return (
    <section className="py-24 bg-makzen-cream">
      <div className="container mx-auto px-4">
        
        <div className="text-center mb-12">
          <h2 className="text-3xl md:text-4xl font-heading font-bold mb-4 text-makzen-charcoal">
            FOLLOW THE CRUNCH
          </h2>
          <a href="#" className="text-makzen-saffron font-bold hover:text-makzen-orange transition-colors">
            @makzen
          </a>
        </div>

        <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-4 mb-12">
          {[...Array(6)].map((_, i) => (
            <div key={i} className="aspect-square bg-makzen-beige rounded-xl relative group overflow-hidden cursor-pointer">
              {/* Overlay */}
              <div className="absolute inset-0 bg-makzen-green/80 opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex items-center justify-center z-10">
                <Camera className="text-white" size={32} />
              </div>
              
              {/* Placeholder Content */}
              <div className="absolute inset-0 flex items-center justify-center text-makzen-charcoal/20 font-bold text-4xl group-hover:scale-110 transition-transform duration-500">
                📸
              </div>
            </div>
          ))}
        </div>

        <div className="text-center">
          <button className="border-2 border-makzen-charcoal text-makzen-charcoal hover:bg-makzen-charcoal hover:text-white px-8 py-3 rounded font-bold tracking-wide transition-colors flex items-center gap-2 mx-auto">
            <Camera size={18} />
            FOLLOW US
          </button>
        </div>

      </div>
    </section>
  );
};

export default InstagramGrid;
