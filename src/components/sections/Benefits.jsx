import React from 'react';

const Benefits = () => {
  const benefits = [
    { icon: "🌱", title: "Premium Ingredients" },
    { icon: "🔥", title: "Roasted, Never Fried" },
    { icon: "🥜", title: "Plant-Based Protein" },
    { icon: "✨", title: "Made for Everyday Snacking" }
  ];

  return (
    <section className="border-y border-makzen-beige/60 bg-white py-8">
      <div className="container mx-auto px-4">
        <div className="grid grid-cols-2 md:grid-cols-4 gap-6 md:gap-4 divide-x-0 md:divide-x divide-makzen-beige">
          {benefits.map((benefit, index) => (
            <div key={index} className="flex flex-col items-center justify-center text-center px-4">
              <span className="text-3xl mb-3">{benefit.icon}</span>
              <h4 className="font-bold text-sm text-makzen-charcoal uppercase tracking-wide">
                {benefit.title}
              </h4>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Benefits;
