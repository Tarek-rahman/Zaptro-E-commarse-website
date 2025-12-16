import React, { useState } from 'react';
import { getData } from '../context/DataContext';

const arrObj = [
  { text: 'All', page: 1 },
  { text: 'Winter', page: 2 },
  { text: 'Weader', page: 3 },
  { text: 'Phone', page: 4 },
  { text: 'Laptop', page: 5 },
  { text: 'Cavel', page: 6 },
  { text: 'Quize', page: 7 },
  { text: 'Todos', page: 8 },
];

const FilterSection = ({ input, setInput, setPagination }) => {
  const [range, setRange] = useState([0, 600]);
  const { getPage } = getData();
  return (
    <div className="bg-gray-100 mt-10 p-4 rounded-md h-max hidden md:block">
      <input
        type="text"
        placeholder="Search..."
        value={input}
        onChange={e => {
          setInput(e.target.value);
        }}
        className="bg-white px-2 py-1 rounded-md border-2 border-gray-400"
      />
      {/* category only data */}
      <h2 className="mt-4 text-xl font-semibold">Category</h2>
      <div className="flex flex-col gap-2 mt-3">
        {arrObj.map((obj, index) => (
          <div className="flex gap-2" key={index}>
            <input type="checkbox" id="checkbox" name="checkbox" />
            <label
              onClick={() => {
                getPage(obj.page);
                setPagination(1);
              }}
              className="cursor-pointer uppercase"
            >
              {obj.text}
            </label>
          </div>
        ))}
      </div>
      {/* brand only data */}
      <h2 className="mt-4 text-xl font-semibold">Brand</h2>
      <select
        onChange={e => {
          const current = arrObj.filter(obj => obj.text == e.target.value);
          getPage(current.page);
          setPagination(1);
        }}
        className="mt-3 bg-white w-full p-2 rounded-md"
      >
        {arrObj.map((obj, index) => (
          <option key={index} value={obj.text}>
            {obj.text}
          </option>
        ))}
      </select>
      {/* price range */}
      <h2 className="mt-4 text-xl font-semibold">Brand</h2>
      <div className="flex flex-col gap-2">
        <label htmlFor="">
          Price Range: ${range[0]} - ${range[1]}
        </label>
        <input
          type="range"
          min={0}
          max={600}
          value={range[1]}
          onChange={e => setRange([0, e.target.value])}
        />
      </div>
    </div>
  );
};

export default FilterSection;
