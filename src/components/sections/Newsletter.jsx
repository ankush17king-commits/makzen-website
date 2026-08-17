import React from 'react';

const Newsletter = () => {
  return (
    <section className="py-24 bg-makzen-green text-makzen-cream">
      <div className="container mx-auto px-4 md:px-8">
        <div className="max-w-2xl mx-auto text-center">
          
          <h2 className="text-4xl md:text-5xl font-heading font-bold mb-6 text-white">
            GET THE GOOD STUFF.
          </h2>
          
          <p className="text-lg text-makzen-beige/80 mb-10 leading-relaxed">
            New flavours, exclusive offers and occasional snack-related mischief. Straight to your inbox. No spam, we promise.
          </p>
          
          <form className="flex flex-col sm:flex-row gap-4 max-w-lg mx-auto" onSubmit={(e) => e.preventDefault()}>
            <input 
              type="email" 
              placeholder="Enter your email" 
              className="flex-1 px-6 py-4 rounded bg-white/10 border border-makzen-beige/30 text-white placeholder-white/50 focus:outline-none focus:border-makzen-saffron transition-colors"
              required
            />
            <button 
              type="submit"
              className="bg-makzen-saffron hover:bg-makzen-orange text-white px-8 py-4 rounded font-bold tracking-wide transition-colors whitespace-nowrap"
            >
              JOIN MAKZEN
            </button>
          </form>
          
        </div>
      </div>
    </section>
  );
};

export default Newsletter;
