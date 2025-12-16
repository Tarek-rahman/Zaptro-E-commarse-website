import { useState } from 'react';
import { MapPin } from 'lucide-react';
import { Link, NavLink } from 'react-router-dom';
import { FaCaretDown } from 'react-icons/fa';
import { IoCartOutline } from 'react-icons/io5';
import {
  SignedIn,
  SignedOut,
  SignInButton,
  UserButton,
} from '@clerk/clerk-react';
import { CgClose } from 'react-icons/cg';
import { useCart } from '../../context/CartContext';
import { HiMenuAlt1, HiMenuAlt3 } from 'react-icons/hi';
import RasponsiveManu from '../RasponsiveManu';

const Navber = ({ location, setOpenLocation }) => {
  const [openDropdown, setOpenDropdown] = useState(false);
  const { cartItem } = useCart();
  const [openNav, setOpenNav] = useState(false);
  const handleOpen = () => {
    setOpenDropdown(!openDropdown);
  };
  return (
    <div className="bg-white p-3 px-6 md:px-3 shadow-2xl">
      <div className="max-w-6xl mx-auto flex justify-between items-center">
        {/* logo section */}
        <div className="flex gap-7 items-center">
          <Link to={'/'}>
            <h1 className="font-bold text-3xl">
              <span className="font-serif text-red-500">Z</span>aptro
            </h1>
          </Link>
          <div className="md:flex gap-1 cursor-pointer text-gray-700 items-center hidden">
            <MapPin className="text-red-500" />
            <span className="font-semibold">
              {location ? (
                <div className="-space-y-1">
                  <p>{location.country}</p>
                  <p>{location.state}</p>
                </div>
              ) : (
                'Add Address'
              )}
            </span>
            <FaCaretDown onClick={handleOpen} />
          </div>
          {openDropdown ? (
            <div className="w-[242px] h-max bg-white border-2 p-5 shadow-2xl z-50 fixed top-16 left-44 border-gray-100 rounded-md">
              <h1 className="font-semibold mb-4 text-xl flex justify-between">
                Change location
                <span className="cursor-pointer" onClick={handleOpen}>
                  <CgClose />
                </span>
              </h1>
              <button
                onClick={() => {
                  setOpenLocation(true);
                }}
                className="bg-red-500 text-white rounded-md px-3 py-1 cursor-pointer hover:bg-red-400 block mx-auto"
              >
                Detect my location
              </button>
            </div>
          ) : null}
        </div>
        {/* menu section */}
        <nav className="flex items-center gap-7">
          <ul className="md:flex gap-7 items-center text-xl font-semibold hidden">
            <NavLink
              to={'/'}
              className={({ isActive }) =>
                `${
                  isActive
                    ? 'border-b-2 transition-all border-red-500'
                    : 'text-black'
                }`
              }
            >
              <li>Home</li>
            </NavLink>
            <NavLink
              to={'/products'}
              className={({ isActive }) =>
                `${
                  isActive
                    ? 'border-b-2 transition-all border-red-500'
                    : 'text-black'
                }`
              }
            >
              <li>Products</li>
            </NavLink>
            <NavLink
              to={'/about'}
              className={({ isActive }) =>
                `${
                  isActive
                    ? 'border-b-2 transition-all border-red-500'
                    : 'text-black'
                }`
              }
            >
              <li>About</li>
            </NavLink>
            <NavLink
              to={'/contact'}
              className={({ isActive }) =>
                `${
                  isActive
                    ? 'border-b-2 transition-all border-red-500'
                    : 'text-black'
                }`
              }
            >
              <li>Contact</li>
            </NavLink>
          </ul>
          <Link to={'/cart'} className="relative">
            <IoCartOutline className="h-7 w-7" />
            <span className="bg-red-500 px-2 rounded-full text-white absolute -top-2 left-5">
              {cartItem.length}
            </span>
          </Link>
          <div className="hidden md:block">
            <SignedOut>
              <SignInButton className="bg-red-500 cursor-pointer px-3 py-1 rounded-md text-white" />
            </SignedOut>
            <SignedIn>
              <UserButton />
            </SignedIn>
          </div>
          {openNav ? (
            <HiMenuAlt3
              className="w-7 h-7 md:hidden"
              onClick={() => setOpenNav(false)}
            />
          ) : (
            <HiMenuAlt1
              className="w-7 h-7 md:hidden"
              onClick={() => setOpenNav(true)}
            />
          )}
        </nav>
      </div>
      <RasponsiveManu openNav={openNav} setOpenNav={setOpenNav} />
    </div>
  );
};

export default Navber;
