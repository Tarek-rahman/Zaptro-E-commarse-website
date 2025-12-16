import { useUser } from '@clerk/clerk-react';
import React from 'react';
import { Navigate } from 'react-router-dom';

const ProtectCart = ({ children }) => {
  const user = useUser();
  console.log(user);
  return <div>{user.user ? children : <Navigate to={'/'} />}</div>;
};

export default ProtectCart;
