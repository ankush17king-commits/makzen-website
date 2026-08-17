import React, { useEffect } from 'react';
import Hero from '../components/sections/Hero';
import Benefits from '../components/sections/Benefits';
import Bestsellers from '../components/sections/Bestsellers';
import ShopByFlavour from '../components/sections/ShopByFlavour';
import FeaturedProduct from '../components/sections/FeaturedProduct';
import WhyMakhana from '../components/sections/WhyMakhana';
import BrandStory from '../components/sections/BrandStory';
import HowWeMakeIt from '../components/sections/HowWeMakeIt';
import Testimonials from '../components/sections/Testimonials';
import InstagramGrid from '../components/sections/InstagramGrid';
import FAQ from '../components/sections/FAQ';
import Newsletter from '../components/sections/Newsletter';

const Home = () => {
  useEffect(() => {
    window.scrollTo(0, 0);
  }, []);

  return (
    <div className="page-transition-enter-active">
      <Hero />
      <Benefits />
      <Bestsellers />
      <ShopByFlavour />
      <FeaturedProduct />
      <WhyMakhana />
      <BrandStory />
      <HowWeMakeIt />
      <Testimonials />
      <InstagramGrid />
      <FAQ />
      <Newsletter />
    </div>
  );
};

export default Home;
