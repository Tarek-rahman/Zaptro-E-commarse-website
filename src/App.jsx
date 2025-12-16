import React, { useEffect, useState } from 'react';
import { BrowserRouter, Route, Routes } from 'react-router-dom';
import Home from './components/pages/Home';
import Products from './components/pages/Products';
import About from './components/pages/About';
import Contact from './components/pages/Contact';
import Cart from './components/pages/Cart';
import Navber from './components/sheare/Navber';
import axios from 'axios';
import Footer from './components/sheare/Footer';
import CategoryProduct from './components/pages/CategoryProduct';
import { useCart } from './context/CartContext';
import ProtectCart from './components/ProtectCart';

const App = () => {
  const [location, setLocation] = useState(null);
  const [openLocation, setOpenLocation] = useState(false);
  const { cartItem, setCartItem } = useCart();
  const getLocation = async () => {
    navigator.geolocation.getCurrentPosition(async pos => {
      const { latitude, longitude } = pos.coords;

      const url = `https://nominatim.openstreetmap.org/reverse?lat=${latitude}&lon=${longitude}&format=json`;
      try {
        const location = await axios.get(url);
        const currentLocation = location.data.address;
        if (openLocation) {
          setLocation(currentLocation);
        }
      } catch (error) {
        console.log(error.massage);
      }
    });
  };
  useEffect(() => {
    getLocation();
  }, [openLocation]);

  return (
    <BrowserRouter>
      <Navber
        location={location}
        setLocation={setLocation}
        setOpenLocation={setOpenLocation}
      />
      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/products" element={<Products />} />
        <Route path="/about" element={<About />} />
        <Route path="/contact" element={<Contact />} />
        <Route
          path="/cart"
          element={
            <ProtectCart>
              <Cart location={location} setOpenLocation={setOpenLocation} />
            </ProtectCart>
          }
        />
        <Route path="category/:category" element={<CategoryProduct />} />
      </Routes>
      <Footer />
    </BrowserRouter>
  );
};

export default App;
