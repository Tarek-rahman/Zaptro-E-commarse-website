import React from 'react';
import banner from '../assets/banner1.jpg';
const MidBanner = () => {
  return (
    <div className="bg-green-100 md:py-20 px-2 py-2">
      <div
        className="relative max-w-7xl mx-auto md:rounded-2xl pt-24 bg-cover bg-center h-[500px] md:h-[500px]"
        style={{
          backgroundImage: `url(${banner})`,
          backgroundPosition: 'center',
          backgroundAttachment: 'fixed',
        }}
      >
        <div className="absolute inset-0 bg-black/60 md:rounded-2xl flex flex-col justify-center items-center text-white px-2">
          <h1 className="text-3xl md:text-5xl lg:text-6xl font-bold mb-4 ">
            Next-Gen Electronics at Your Fingertips
          </h1>
          <p className="text-lg md:text-xl mb-6">
            Discover the latest tech innovations with unbeatable prices and free
            shipping on all orders.
          </p>
          <button className="bg-red-500 hover:bg-red-600 text-white px-4 py-2 rounded-lg md:py-3 md:px-6 transition duration-300 cursor-pointer">
            Shop Now
          </button>
        </div>
      </div>
    </div>
  );
};

export default MidBanner;
