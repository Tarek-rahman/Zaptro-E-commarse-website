import React from 'react';
import { useCart } from '../context/CartContext';

const ProductListViwe = ({ product }) => {
  const price = Math.floor(Math.random() * 600);
  const { addToCart } = useCart();
  return (
    <div className="flex md:flex-row flex-col gap-10 bg-gray-200 md:p-1 p-3">
      <a href={product.url} target="blank" className="w-full">
        <img
          src={product.download_url}
          alt="product image"
          className=" w-full object-cover h-60 cursor-pointer"
        />
      </a>
      <div className="">
        <h2 className="text-2xl font-semibold">
          {product.author}, Lorem ipsum dolor sit amet consectetur adipisicing
          elit. Deserunt architecto veritatis nemo voluptatibus facilis eligendi
          cumque numquam libero saepe perferendis!
        </h2>
        <p className="flex items-center">
          $<span className="font-bold text-3xl">{price}</span>$(9% off)
        </p>
        <p>
          FREE delivery <span className="font-semibold">Fri, 18 Apr</span>
        </p>
        <p>
          Or fastest delivery{' '}
          <span className="font-semibold">Tomorrow, 17 Apr</span>
        </p>
        <button
          onClick={() => {
            addToCart(product);
          }}
          className="bg-red-500 cursor-pointer py-1 px-4 rounded-md text-white mt-5"
        >
          Add to cart
        </button>
      </div>
    </div>
  );
};

export default ProductListViwe;
