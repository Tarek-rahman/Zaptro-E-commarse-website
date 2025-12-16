import React from 'react';
import { useNavigate } from 'react-router-dom';

const About = () => {
  const navigate = useNavigate();
  return (
    <div className="py-10 md:px-32">
      <div className="bg-white shadow-2xl p-5 rounded-2xl">
        <h1 className="text-center text-4xl font-bold mb-5">About Zaptro</h1>
        <p className="text-lg text-gray-600 mb-5">
          Welcome to <span className="text-red-600">Zaptro</span>, your one-stop
          destination for the latest and greatest in electronics. From
          cutting-edge gadgets to must-have accessories, we’re here to power up
          your tech life with premium products and unbeatable service.
        </p>
        <div>
          <h2 className="font-semibold text-red-600 text-2xl mb-3">
            Our Mission
          </h2>
          <p className="text-lg text-gray-600 mb-5">
            At Zaptro, our mission is to make innovative technology accessible
            to everyone. We’re passionate about connecting people with the tools
            and tech they need to thrive in a digital world — all at competitive
            prices and delivered with speed and care.
          </p>
        </div>
        <div>
          <h2 className="font-semibold text-red-600 text-2xl mb-3">
            Why Choose Zaptro?
          </h2>
          <ul className="text-lg text-gray-600 mb-5 list-disc  pl-5">
            <li>Top-quality electronic products from trusted brands</li>
            <li>Lightning-fast and secure shipping</li>
            <li>Reliable customer support, always ready to help</li>
            <li>Easy returns and hassle-free shopping experience</li>
          </ul>
        </div>
        <div>
          <h2 className="font-semibold text-red-600 text-2xl mb-3">
            Our Vision
          </h2>
          <p className="text-lg text-gray-600 mb-5">
            We envision a future where technology elevates everyday life. At
            Zaptro, we’re committed to staying ahead of the curve, offering
            cutting-edge solutions that are both practical and affordable.
          </p>
        </div>
        <div className="text-center">
          <h2 className="font-semibold text-red-600 text-2xl mb-3">
            Join the Zaptro Family
          </h2>
          <p className="text-lg text-gray-600 mb-5">
            Whether you’re a tech enthusiast, a professional, or just looking
            for something cool and functional — Zaptro has something for
            everyone.
          </p>
          <button
            onClick={() => {
              navigate('/products');
              window.scrollTo(0, 0);
            }}
            className="bg-red-600 px-5 py-2 cursor-pointer rounded-md text-white hover:bg-red-700 transition-all"
          >
            Start Shopping
          </button>
        </div>
      </div>
    </div>
  );
};

export default About;
