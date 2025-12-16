import { IoCartOutline } from 'react-icons/io5';
import { useCart } from '../context/CartContext';

const ProductCart = ({ product }) => {
  const { addToCart } = useCart();
  const price = Math.floor(Math.random(1) * 500);
  return (
    <div className="border border-gray-100 cursor-pointer hover:scale-105 hover:shadow-2xl rounded-2xl p-2 h-max transition-all">
      <a href={product.url} target="blank">
        <img
          src={product.download_url}
          alt="product"
          className="bg-gray-100 aspect-square"
        />
        <h2 className="p-1 font-semibold">{product.author}</h2>
        <p className="my-1 text-gray-600 font-bold text-xl">Price: {price}</p>
      </a>
      <button
        onClick={() => {
          addToCart(product);
        }}
        className="bg-red-500 text-white text-lg cursor-pointer px-3 py-2 rounded-md flex justify-center items-center font-semibold gap-1 w-full"
      >
        <IoCartOutline className="w-6 h-6" /> Add to Cart
      </button>
    </div>
  );
};

export default ProductCart;
