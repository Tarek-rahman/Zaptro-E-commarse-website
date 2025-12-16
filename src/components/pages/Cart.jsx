import { useCart } from '../../context/CartContext';
import { RiDeleteBinLine } from 'react-icons/ri';
import { LuNotebookText } from 'react-icons/lu';
import { MdDeliveryDining } from 'react-icons/md';
import { GiShoppingBag } from 'react-icons/gi';
import { useUser } from '@clerk/clerk-react';
import shopping from '../../assets/shopping.png';
import { useNavigate } from 'react-router-dom';

const Cart = ({ location, setOpenLocation }) => {
  const { cartItem, deleteToCart, incrementQuantity, decrementQuantity } =
    useCart();
  const user = useUser();
  const navigate = useNavigate();
  const totalPrice = cartItem.reduce(
    (total, item) => (total += item.price * item.quantity),
    0
  );
  return (
    <div className="mt-10 max-w-6xl mx-auto mb-5">
      {cartItem.length > 0 ? (
        <div>
          <h2 className="font-bold text-2xl pl-2 md:pl-0">
            My Cart ({cartItem.length})
          </h2>
          <div>
            <div className="mt-10 flex flex-col gap-2 md:gap-5">
              {cartItem.map((product, index) => {
                return (
                  <div
                    key={index}
                    className="flex items-center gap-4 justify-between bg-gray-300 p-2 md:p-5 rounded-md"
                  >
                    <div className="flex gap-4 items-center">
                      <img
                        src={product.download_url}
                        alt="image"
                        className="w-[100px]"
                      />
                      <div className="">
                        <p className="md:text-lg text-sm">{product.author}</p>
                        <p className="text-red-500 font-semibold md:text-lg text-sm">
                          ${product.price}
                        </p>
                      </div>
                    </div>
                    <div className="bg-red-500 text-white py-1 md:py-2 px-4 rounded-md flex gap-2 items-center">
                      <button
                        className="cursor-pointer text-lg p-1"
                        onClick={() => {
                          decrementQuantity(product.id);
                        }}
                      >
                        -
                      </button>
                      <p>{product.quantity}</p>
                      <button
                        className="cursor-pointer text-lg p-1"
                        onClick={() => {
                          incrementQuantity(product.id);
                        }}
                      >
                        +
                      </button>
                    </div>
                    <div className="p-2 hover:bg-white rounded-full transition-all">
                      <RiDeleteBinLine
                        className="text-3xl text-red-500 cursor-pointer"
                        onClick={() => {
                          deleteToCart(product.id);
                        }}
                      />
                    </div>
                  </div>
                );
              })}
            </div>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-20">
              <div className="bg-gray-100 p-7 mt-4 rounded-md space-y-2">
                <h2 className="text-gray-800 font-bold text-xl">
                  Delivery Info
                </h2>
                <div className="flex flex-col space-y-1">
                  <label htmlFor="">Full Name</label>
                  <input
                    type="text"
                    placeholder="Enter your name"
                    className="p-2 rounded-md"
                    value={user?.user?.fullName}
                  />
                </div>
                <div className="flex flex-col space-y-1">
                  <label htmlFor="">Address</label>
                  <input
                    type="text"
                    placeholder="Enter your address"
                    className="p-2 rounded-md"
                    value={location?.residential}
                  />
                </div>
                <div className="flex w-full gap-5">
                  <div className="flex flex-col space-y-1 w-full">
                    <label htmlFor="">State</label>
                    <input
                      type="text"
                      placeholder="Enter your state"
                      className="p-2 rounded-md w-full"
                      value={location?.state_district}
                    />
                  </div>
                  <div className="flex flex-col space-y-1 w-full">
                    <label htmlFor="">PostCode</label>
                    <input
                      type="text"
                      placeholder="Enter your postCode"
                      className="p-2 rounded-md w-full"
                      value={location?.postcode}
                    />
                  </div>
                </div>
                <div className="flex w-full gap-5">
                  <div className="flex flex-col space-y-1 w-full">
                    <label htmlFor="">Country</label>
                    <input
                      type="text"
                      placeholder="Enter your Country"
                      className="p-2 rounded-md w-full"
                      value={location?.country}
                    />
                  </div>
                  <div className="flex flex-col space-y-1 w-full">
                    <label htmlFor="">Phone No</label>
                    <input
                      type="text"
                      placeholder="Enter your Number"
                      className="p-2 rounded-md w-full"
                    />
                  </div>
                </div>
                <div>
                  <button className="bg-red-600 text-white py-1 px-4 rounded-md cursor-pointer active:scale-95">
                    Submit
                  </button>
                </div>
                <div className="flex flex-col items-center gap-2">
                  <p className="text-gray-500">-----OR-----</p>
                  <button
                    className="bg-red-600 text-white py-1 px-4 rounded-md cursor-pointer active:scale-95"
                    onClick={() => setOpenLocation(true)}
                  >
                    Detect Location
                  </button>
                </div>
              </div>
              <div className="bg-white border border-gray-100 shadow-2xl rounded-md p-7 mt-4 space-y-2 h-max">
                <h2 className="text-gray-800 font-bold text-lg">
                  Bill details
                </h2>
                <div className="flex justify-between items-center">
                  <h2 className="flex items-center gap-1 text-gray-700">
                    <LuNotebookText /> Item total
                  </h2>
                  <p>${totalPrice}</p>
                </div>
                <div className="flex justify-between items-center">
                  <h2 className="flex items-center gap-1 text-gray-700">
                    <MdDeliveryDining /> Delivery Charge
                  </h2>
                  <p className="text-red-500 font-semibold">
                    <span className="text-gray-700 line-through">$25</span> FREE
                  </p>
                </div>
                <div className="flex justify-between items-center">
                  <h2 className="flex items-center gap-1 text-gray-700">
                    <GiShoppingBag /> Handling Charge
                  </h2>
                  <p className="text-red-500 font-semibold"> $5</p>
                </div>
                <hr className="text-gray-200 mt-2" />
                <div className="flex justify-between items-center">
                  <h2 className="flex items-center gap-1 text-gray-700">
                    {' '}
                    Grand total
                  </h2>
                  <p className="font-semibold text-lg">${totalPrice + 5}</p>
                </div>
                <div>
                  <h2 className="font-semibold text-gray-700 mb-3 mt-7">
                    Apply Promo Code
                  </h2>
                  <div className="flex gap-3">
                    <input
                      type="text"
                      placeholder="Enter code"
                      className="p-2 rounded-md w-full"
                    />
                    <button className="bg-white text-black px-4 py-1 border border-gray-200 rounded-md cursor-pointer">
                      Apply
                    </button>
                  </div>
                </div>
                <button className="w-full bg-red-500 text-white px-3 py-1 cursor-pointer rounded-md mt-3">
                  Proceed to Checkout
                </button>
              </div>
            </div>
            .
          </div>
        </div>
      ) : (
        <div className="flex flex-col justify-center items-center gap-5 h-[500px]">
          <h2 className="text-red-500/80 font-bold md:text-4xl text-3xl pl-2 md:pl-0">
            Oh no! your cart is empty
          </h2>
          <img src={shopping} alt="" className="w-[300px]" />
          <button
            onClick={() => {
              navigate('/products');
              window.scrollTo(0, 0);
            }}
            className="bg-red-500 cursor-pointer py-1 px-4 rounded-md text-white active:scale-95"
          >
            Continue Shopping
          </button>
        </div>
      )}
    </div>
  );
};

export default Cart;
