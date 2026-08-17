import React from 'react';

const WhyMakhana = () => {
  const reasons = [
    {
      title: "LIGHT & CRUNCHY",
      desc: "A satisfying snack for any time of day that won't weigh you down."
    },
    {
      title: "ROASTED",
      desc: "Carefully roasted, never fried, for that irresistible crunch."
    },
    {
      title: "PLANT-BASED",
      desc: "A naturally plant-based snack perfect for modern diets."
    },
    {
      title: "FULL OF FLAVOUR",
      desc: "Bold, mouth-watering seasonings packed into every single bite."
    }
  ];

  return (
    <section id="why" className="py-24 bg-makzen-green text-makzen-cream">
      <div className="container mx-auto px-4 md:px-8">
        
        <div className="max-w-3xl mb-16">
          <h2 className="text-4xl md:text-5xl font-heading font-bold mb-6 text-makzen-saffron">
            WHY MAKHANA?
          </h2>
          <p className="text-lg md:text-xl text-makzen-beige/80 leading-relaxed">
            Forget boring snacks. Makhana gives you the crunch you crave without feeling like you're reaching for another greasy bag of chips. It's the ultimate snack upgrade.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-12 lg:gap-8">
          {reasons.map((reason, index) => (
            <div key={index} className="flex flex-col border-t border-makzen-beige/20 pt-6">
              <h3 className="text-xl font-bold tracking-wide mb-3">{reason.title}</h3>
              <p className="text-makzen-beige/70 leading-relaxed">{reason.desc}</p>
            </div>
          ))}
        </div>

      </div>
    </section>
  );
};

export default WhyMakhana;
