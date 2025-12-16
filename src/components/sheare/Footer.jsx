import React from 'react';
import { FaFacebook, FaInstagram, FaTwitter, FaYoutube } from 'react-icons/fa';
const Footer = () => {
  return (
    <div className="bg-gray-900 text-white py-6">
      <div className="lg:flex lg:justify-between p-6">
        <div className="">
          <h3 className="text-2xl text-red-500 font-bold mb-1">Zaptro</h3>
          <p className="text-sm leading-6">
            Powering Your World with the Best in Electronics.
          </p>
          <p className="text-sm leading-6">
            123 Electronics St, Style City, NY 10001
          </p>
          <p className="text-sm leading-6">Email: mdtarekr@gmail.com</p>
          <p className="text-sm leading-6">Phone: 017 8979 6062</p>
        </div>
        <div className="">
          <h3 className="text-2xl font-bold mb-1">Customer Service</h3>
          <p className="text-sm leading-6">Contact Us</p>
          <p className="text-sm leading-6">Shipping & Returns</p>
          <p className="text-sm leading-6">FAQs</p>
          <p className="text-sm leading-6">Order Tracking</p>
          <p className="text-sm leading-6">Size Guide</p>
        </div>
        <div className="">
          <h3 className="text-2xl font-bold mb-1">Follow Us</h3>
          <div className="flex gap-2">
            <FaFacebook />
            <FaInstagram />
            <FaTwitter />
            <FaYoutube />
          </div>
        </div>
        <div className="">
          <h3 className="text-2xl font-bold mb-1">Stay in the Loop</h3>
          <p className="text-sm leading-6 mb-2">
            Subscribe to get special offers, free giveaways, and more
          </p>
          <form>
            <input
              type="email"
              placeholder="Enter your email"
              className="bg-white text-black px-2 py-1 rounded-l-md active:border-none"
            />
            <button className="bg-red-500 px-2 py-1 rounded-r-md">
              Subscribe
            </button>
          </form>
        </div>
      </div>
      <hr className="text-gray-500" />
      <div className="text-center py-4">
        <p>
          {' '}
          &copy; 2025 <span className="text-red-500">Zaptro</span>. All rights
          reserved
        </p>
      </div>
    </div>
  );
};

export default Footer;
