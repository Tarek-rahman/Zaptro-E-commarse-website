import { UserButton, useUser } from '@clerk/clerk-react';
import React from 'react';
import { FaUserCircle } from 'react-icons/fa';
import { Link } from 'react-router-dom';

const RasponsiveManu = ({ openNav, setOpenNav }) => {
  const { user } = useUser();
  return (
    <div
      className={`${
        openNav ? 'left-0' : '-left-full'
      } fixed bottom-0 top-0 h-screen w-[75%] flex flex-col z-20 bg-white justify-between text-black px-8 pt-12 pb-4 md:hidden rounded-r-xl transition-all shadow-md`}
    >
      <div>
        <div className="flex items-center justify-start gap-3">
          {user ? <UserButton size={50} /> : <FaUserCircle size={50} />}
          <div>
            <h2>Hello, {user?.firstName}</h2>
            <p className="text-sm text-slate-500">Premium User</p>
          </div>
        </div>
        <nav className="mt-5">
          <ul className="flex flex-col gap-4 font-semibold">
            <Link
              to={'/'}
              onClick={() => setOpenNav(false)}
              className="cursor-pointer"
            >
              <li>Home</li>
            </Link>
            <Link
              to={'/products'}
              onClick={() => setOpenNav(false)}
              className="cursor-pointer"
            >
              <li>Products</li>
            </Link>
            <Link
              to={'/about'}
              onClick={() => setOpenNav(false)}
              className="cursor-pointer"
            >
              <li>About</li>
            </Link>
            <Link
              to={'/contact'}
              onClick={() => setOpenNav(false)}
              className="cursor-pointer"
            >
              <li>Contact</li>
            </Link>
          </ul>
        </nav>
      </div>
    </div>
  );
};

export default RasponsiveManu;
