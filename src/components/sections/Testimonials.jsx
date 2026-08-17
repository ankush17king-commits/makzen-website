import React from 'react';

const Testimonials = () => {
  const reviews = [
    {
      text: "Finally found a healthy snack that doesn't taste like cardboard. The Cheese & Peri Peri is insanely good.",
      author: "Aarav",
      location: "Mumbai",
      rating: 5
    },
    {
      text: "The crunch is addictive. I finished the entire pack during one movie. Need to stock up!",
      author: "Riya",
      location: "Delhi",
      rating: 5
    },
    {
      text: "Perfect evening snack. The flavour is actually amazing and leaves no greasy feeling.",
      author: "Karan",
      location: "Bengaluru",
      rating: 4
    }
  ];

  return (
    <section className="py-24 bg-white">
      <div className="container mx-auto px-4 md:px-8">
        
        <h2 className="text-3xl md:text-4xl font-heading font-bold text-center mb-16 text-makzen-green">
          LOVE AT FIRST CRUNCH
        </h2>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {reviews.map((review, index) => (
            <div key={index} className="bg-makzen-cream p-8 rounded-2xl border border-makzen-beige">
              <div className="flex text-makzen-saffron mb-6">
                {[...Array(5)].map((_, i) => (
                  <span key={i} className={i < review.rating ? "opacity-100" : "opacity-30"}>★</span>
                ))}
              </div>
              
              <p className="text-lg text-makzen-charcoal/80 mb-8 italic">
                "{review.text}"
              </p>
              
              <div className="mt-auto">
                <p className="font-bold">{review.author}</p>
                <p className="text-sm text-makzen-charcoal/60 uppercase tracking-wider">{review.location}</p>
              </div>
            </div>
          ))}
        </div>

      </div>
    </section>
  );
};

export default Testimonials;
