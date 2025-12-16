import React from 'react';
import Carousel from '../Carousel';
import MidBanner from '../MidBanner';
import Features from '../Features';

const Home = () => {
  return (
    <div className="overflow-x-hidden">
      <Carousel />
      <MidBanner />
      <Features />
    </div>
  );
};

export default Home;
