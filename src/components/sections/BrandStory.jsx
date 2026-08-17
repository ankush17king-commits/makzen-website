import React from 'react';
import { Link } from 'react-router-dom';

const BrandStory = () => {
  return (
    <section className="py-24 bg-white overflow-hidden">
      <div className="container mx-auto px-4 md:px-8">
        <div className="flex flex-col lg:flex-row items-center gap-16 lg:gap-24">
          
          <div className="w-full lg:w-1/2">
            <h2 className="text-4xl md:text-5xl font-heading font-bold mb-8 text-makzen-charcoal">
              SNACKING,<br/>
              <span className="text-makzen-saffron">REINVENTED.</span>
            </h2>
            
            <div className="space-y-6 text-lg text-makzen-charcoal/80 leading-relaxed mb-10">
              <p>
                Makzen was created with a simple idea — healthy snacking shouldn't mean boring snacking.
              </p>
              <p>
                We took the humble makhana and gave it a modern twist: premium ingredients, bold flavours, and an addictive crunch that keeps you coming back for more.
              </p>
              <p>
                From study sessions to office breaks, movie nights to road trips — Makzen is made to be the snack you actually look forward to eating.
              </p>
            </div>
            
            <Link to="/about" className="inline-block border-b-2 border-makzen-saffron text-makzen-saffron font-bold pb-1 hover:text-makzen-orange hover:border-makzen-orange transition-colors">
              READ OUR FULL STORY
            </Link>
          </div>

          <div className="w-full lg:w-1/2 relative">
            {/* Image Composition */}
            <div className="relative aspect-[4/3] rounded-3xl overflow-hidden bg-makzen-beige">
              {/* Decorative shapes for lifestyle feel */}
              <div className="absolute top-0 right-0 w-64 h-64 bg-makzen-saffron rounded-full blur-3xl opacity-20 -translate-y-1/2 translate-x-1/2"></div>
              <div className="absolute bottom-0 left-0 w-80 h-80 bg-makzen-green rounded-full blur-3xl opacity-10 translate-y-1/2 -translate-x-1/2"></div>
              
              <div className="absolute inset-0 flex items-center justify-center">
                <div className="text-center">
                   <h3 className="font-heading text-3xl text-makzen-charcoal/40 font-bold">Makzen Lifestyle</h3>
                </div>
              </div>
            </div>
            
            {/* Floating Element */}
            <div className="absolute -bottom-8 -left-8 md:-bottom-12 md:-left-12 bg-makzen-cream p-6 rounded-2xl shadow-xl max-w-xs border border-makzen-beige">
              <p className="font-heading font-bold text-xl mb-2 text-makzen-green">"Finally, a snack that gets it right."</p>
              <p className="text-sm text-makzen-charcoal/60 uppercase tracking-widest font-bold">— Snack Lovers</p>
            </div>
          </div>

        </div>
      </div>
    </section>
  );
};

export default BrandStory;
