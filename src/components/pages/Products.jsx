import React, { useEffect, useState } from 'react';
import loading from '../../assets/loading.webm';
import { getData } from '../../context/DataContext';
import FilterSection from '../FilterSection';
import ProductCart from '../ProductCart';
import Pagination from '../Pagination';
import Lottie from 'lottie-react';
import notfound from '../../assets/notfound.json';
import MobileFilter from '../MobileFilter';

const Products = () => {
  const { data, facthAllProducts, setData } = getData();
  const [input, setInput] = useState('');
  const [pagination, setPagination] = useState(1);
  const [openFilter, setOpenFilter] = useState(false);

  useEffect(() => {
    facthAllProducts();
  }, []);
  const shearchItem = data?.filter(item =>
    item.author.toLowerCase().includes(input.toLowerCase())
  );
  const deynamicPage = Math.ceil(shearchItem?.length / 8);
  const handlePagination = selactPage => {
    setPagination(selactPage);
  };
  return (
    <div>
      <div className="max-w-6xl mx-auto px-4 mb-10">
        <MobileFilter
          openFilter={openFilter}
          setOpenFilter={setOpenFilter}
          input={input}
          setInput={setInput}
          setPagination={setPagination}
        />
        {data?.length > 0 ? (
          <>
            <div className="flex gap-8">
              <FilterSection
                input={input}
                setInput={setInput}
                setPagination={setPagination}
              />
              {shearchItem?.length > 0 ? (
                <div className="flex flex-col justify-center items-center">
                  <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 lg:gap-7 md:gap-4 mt-10">
                    {shearchItem
                      .slice(pagination * 8 - 8, pagination * 8)
                      .map(product => (
                        <ProductCart key={product.id} product={product} />
                      ))}
                  </div>
                  <Pagination
                    pagination={pagination}
                    setPagination={setPagination}
                    handlePagination={handlePagination}
                    deynamicPage={deynamicPage}
                  />
                </div>
              ) : (
                <div className="flex justify-center items-center md:h-[500px] md:w-[600px] mt-10 mx-auto">
                  <Lottie animationData={notfound} classID="w-[500px] " />
                </div>
              )}
            </div>
          </>
        ) : (
          <div className="flex items-center justify-center h-[400px]">
            <video autoPlay muted loop>
              <source src={loading} type="video/webm" />
            </video>
          </div>
        )}
      </div>
    </div>
  );
};

export default Products;
