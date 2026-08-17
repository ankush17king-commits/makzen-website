import React from 'react';

const HowWeMakeIt = () => {
  const steps = [
    {
      number: "01",
      title: "SELECT",
      desc: "Premium makhana carefully handpicked and sorted."
    },
    {
      number: "02",
      title: "ROAST",
      desc: "Slowly roasted to create the perfect, airy crunch."
    },
    {
      number: "03",
      title: "FLAVOUR",
      desc: "Generously coated with our bold, delicious signature seasonings."
    }
  ];

  return (
    <section className="py-24 bg-makzen-cream border-t border-makzen-beige">
      <div className="container mx-auto px-4 md:px-8">
        
        <h2 className="text-3xl md:text-4xl font-heading font-bold text-center mb-16 text-makzen-charcoal">
          HOW WE MAKE IT
        </h2>

        <div className="flex flex-col md:flex-row gap-8 lg:gap-16 justify-center relative">
          
          {/* Connecting Line (Desktop) */}
          <div className="hidden md:block absolute top-12 left-[10%] right-[10%] h-0.5 bg-makzen-beige/60 z-0"></div>

          {steps.map((step, index) => (
            <div key={index} className="flex-1 relative z-10 flex flex-col items-center text-center">
              
              <div className="w-24 h-24 rounded-full bg-white shadow-md border-4 border-makzen-cream flex items-center justify-center mb-6">
                <span className="font-heading text-3xl font-bold text-makzen-saffron">{step.number}</span>
              </div>
              
              <h3 className="text-xl font-bold tracking-wide mb-3">{step.title}</h3>
              <p className="text-makzen-charcoal/70 leading-relaxed max-w-xs">
                {step.desc}
              </p>
            </div>
          ))}

        </div>

      </div>
    </section>
  );
};

export default HowWeMakeIt;
