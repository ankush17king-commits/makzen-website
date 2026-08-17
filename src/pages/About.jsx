import React, { useEffect } from 'react';
import BrandStory from '../components/sections/BrandStory';
import WhyMakhana from '../components/sections/WhyMakhana';
import HowWeMakeIt from '../components/sections/HowWeMakeIt';
import Newsletter from '../components/sections/Newsletter';

const About = () => {
  useEffect(() => {
    // If there's a hash in the URL (like #why), don't scroll to top immediately
    if (!window.location.hash) {
      window.scrollTo(0, 0);
    } else {
      const element = document.getElementById(window.location.hash.substring(1));
      if (element) {
        element.scrollIntoView({ behavior: 'smooth' });
      }
    }
  }, []);

  return (
    <div className="page-transition-enter-active">
      {/* Mini Hero */}
      <div className="bg-makzen-beige/30 py-20 text-center">
        <h1 className="text-4xl md:text-6xl font-heading font-bold text-makzen-green mb-4">
          OUR STORY
        </h1>
        <p className="text-lg text-makzen-charcoal/70 max-w-2xl mx-auto px-4">
          The journey of transforming an ancient superfood into the ultimate modern snack.
        </p>
      </div>

      <BrandStory />
      <HowWeMakeIt />
      <WhyMakhana />
      <Newsletter />
    </div>
  );
};

export default About;
