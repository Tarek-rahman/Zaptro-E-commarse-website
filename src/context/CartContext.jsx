import { createContext, useContext, useState } from 'react';
import { toast } from 'react-toastify';
import { useLocalStorage } from 'usehooks-ts';

export const CartContext = createContext(null);
export const CartProvider = ({ children }) => {
  const [cartItem, setCartItem] = useLocalStorage('cartItem', []);
  const [itemPrice, setItemPrice] = useState(100);
  const price = Math.floor(Math.random(1) * 500);
  const addToCart = product => {
    const itemInCart = cartItem.find(item => item.id === product.id);
    if (itemInCart) {
      const updateCart = cartItem.map(item =>
        item.id === product.id ? { ...item, quantity: item.quantity + 1 } : item
      );
      setCartItem(updateCart);
      toast.success('Product quantity increased!');
    } else {
      setItemPrice(price);
      setCartItem([...cartItem, { ...product, quantity: 1, price: itemPrice }]);
      toast.success('Product is added to cart!');
    }
  };
  const incrementQuantity = id => {
    const updateCart = cartItem.map(item =>
      item.id === id ? { ...item, quantity: item.quantity + 1 } : item
    );
    setCartItem(updateCart);
    toast.success('Quantity is increased!');
  };
  const decrementQuantity = id => {
    const updateCart = cartItem.map(item =>
      item.id === id && item.quantity > 1
        ? { ...item, quantity: item.quantity - 1 }
        : item
    );
    setCartItem(updateCart);
    toast.success('Quantity is decreased!');
  };
  const deleteToCart = id => {
    const newItem = cartItem.filter(item => item.id !== id);
    setCartItem(newItem);
    toast.success('Product is deleted from cart!');
  };
  return (
    <CartContext.Provider
      value={{
        cartItem,
        setCartItem,
        addToCart,
        deleteToCart,
        incrementQuantity,
        decrementQuantity,
      }}
    >
      {children}
    </CartContext.Provider>
  );
};

export const useCart = () => useContext(CartContext);
