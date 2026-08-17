import React from 'react';
import { motion } from 'framer-motion';
import { Link } from 'react-router-dom';

const ShopByFlavour = () => {
  const flavours = [
    { name: 'Spicy', icon: '🌶️', desc: 'Peri Peri & Masala', color: 'bg-red-500' },
    { name: 'Cheesy', icon: '🧀', desc: 'Cheese & Creamy', color: 'bg-makzen-saffron' },
    { name: 'Fresh', icon: '🌿', desc: 'Pudina & Herbs', color: 'bg-makzen-green' },
    { name: 'Classic', icon: '🧂', desc: 'Salted & Simple', color: 'bg-makzen-charcoal' }
  ];

  return (
    <section className="py-20 bg-white">
      <div className="container mx-auto px-4 md:px-8">
        
        <h2 className="text-3xl md:text-4xl font-heading font-bold text-center mb-12">
          FIND YOUR CRUNCH
        </h2>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
          {flavours.map((flavour, index) => (
            <Link 
              key={index} 
              to={`/shop?category=${flavour.name}`}
              className="group relative h-64 rounded-2xl overflow-hidden flex flex-col items-center justify-center text-white"
            >
              <div className={`absolute inset-0 ${flavour.color} transition-transform duration-700 group-hover:scale-105`}></div>
              
              {/* Overlay for depth */}
              <div className="absolute inset-0 bg-black/10 group-hover:bg-black/20 transition-colors duration-500"></div>
              
              <div className="relative z-10 text-center transform transition-transform duration-500 group-hover:-translate-y-2">
                <span className="text-5xl mb-4 block drop-shadow-md">{flavour.icon}</span>
                <h3 className="text-2xl font-heading font-bold mb-1 tracking-wide">{flavour.name}</h3>
                <p className="text-sm opacity-90 font-medium">{flavour.desc}</p>
              </div>
            </Link>
          ))}
        </div>

      </div>
    </section>
  );
};

export default ShopByFlavour;
