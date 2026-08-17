import React, { useState } from 'react';
import { ChevronDown } from 'lucide-react';

const FAQ = () => {
  const [openIndex, setOpenIndex] = useState(0);

  const faqs = [
    {
      q: "What is makhana?",
      a: "Makhana, also known as fox nuts or lotus seeds, is a traditional Indian superfood. It's naturally light, crunchy, and packed with nutrients, making it an excellent alternative to unhealthy processed snacks."
    },
    {
      q: "Is Makzen roasted or fried?",
      a: "Makzen is 100% roasted, never fried. We slow-roast our makhana to achieve the perfect airy crunch without the excess oil found in traditional chips."
    },
    {
      q: "What flavours does Makzen offer?",
      a: "We currently offer 6 bold flavours: Cheese & Peri Peri, Classic Salted, Peri Peri Punch, Chatpata Masala, Cream & Onion, and Pudina Twist."
    },
    {
      q: "Are your products plant-based?",
      a: "Yes! Makhana is naturally plant-based. However, some specific flavourings (like Cheese) may contain dairy derivatives. Please check the individual product ingredients if you are strictly vegan."
    },
    {
      q: "How should I store Makzen?",
      a: "Keep your Makzen pouch tightly sealed in a cool, dry place. If left open in a humid environment, makhana can lose its crunch."
    },
    {
      q: "Do you offer combo packs?",
      a: "Yes, we offer variety packs so you can try multiple flavours at a discounted price. Check out our 'Combos' section in the shop."
    }
  ];

  return (
    <section className="py-24 bg-white">
      <div className="container mx-auto px-4 md:px-8 max-w-3xl">
        
        <h2 className="text-3xl md:text-4xl font-heading font-bold text-center mb-12 text-makzen-charcoal">
          ANY QUESTIONS?
        </h2>

        <div className="space-y-4">
          {faqs.map((faq, index) => (
            <div 
              key={index} 
              className={`border border-makzen-beige rounded-xl overflow-hidden transition-all duration-300 ${
                openIndex === index ? 'bg-makzen-cream shadow-sm' : 'bg-white hover:border-makzen-saffron/50'
              }`}
            >
              <button 
                className="w-full px-6 py-5 flex items-center justify-between text-left font-bold text-makzen-charcoal"
                onClick={() => setOpenIndex(openIndex === index ? -1 : index)}
              >
                <span>{faq.q}</span>
                <ChevronDown 
                  className={`transform transition-transform duration-300 text-makzen-saffron ${
                    openIndex === index ? 'rotate-180' : ''
                  }`} 
                  size={20} 
                />
              </button>
              
              <div 
                className={`overflow-hidden transition-all duration-300 ${
                  openIndex === index ? 'max-h-48 opacity-100' : 'max-h-0 opacity-0'
                }`}
              >
                <div className="px-6 pb-5 text-makzen-charcoal/70 leading-relaxed">
                  {faq.a}
                </div>
              </div>
            </div>
          ))}
        </div>

      </div>
    </section>
  );
};

export default FAQ;
