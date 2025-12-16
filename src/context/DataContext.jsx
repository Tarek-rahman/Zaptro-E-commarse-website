import axios from 'axios';
import { createContext, useContext, useState } from 'react';

export const DataContext = createContext(null);

export const DataProvider = ({ children }) => {
  const [data, setData] = useState([]);
  let [page, setPage] = useState(1);
  const getPage = num => {
    setPage(num);
    facthAllProducts();
  };
  const facthAllProducts = async () => {
    try {
      const res = await axios.get(
        'https://picsum.photos/v2/list?page=' + page + '&limit=100'
      );
      setData(res.data);
    } catch (error) {
      console.log(`Products data ${error.massage}`);
    }
  };
  return (
    <DataContext.Provider value={{ data, setData, facthAllProducts, getPage }}>
      {children}
    </DataContext.Provider>
  );
};

export const getData = () => useContext(DataContext);
