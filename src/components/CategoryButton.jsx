import React from 'react';
import { useNavigate } from 'react-router-dom';
import { getData } from '../context/DataContext';

const CategoryButton = props => {
  const navigate = useNavigate();
  const { getPage } = getData();
  return (
    <>
      <button
        onClick={() => {
          navigate(`/category/:${props.text}`);
          getPage(props.category);
        }}
        className="uppercase bg-linear-to-r from-red-500 to- bg-purple-500 text-white px-3 py-1 rounded-md cursor-pointer"
        type="button"
      >
        {props.text}
      </button>
    </>
  );
};

export default CategoryButton;
