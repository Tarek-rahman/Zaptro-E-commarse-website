import React, { useEffect } from 'react';
import { getData } from '../../context/DataContext';
import { ChevronLeft } from 'lucide-react';
import loading from '../../assets/loading.webm';
import ProductListViwe from '../ProductListViwe';
import { useNavigate } from 'react-router-dom';

const CategoryProduct = () => {
  const { data, facthAllProducts } = getData();
  const navigate = useNavigate();
  useEffect(() => {
    facthAllProducts();
    window.scrollTo(0, 0);
  }, []);
  return (
    <div>
      {data.length > 0 ? (
        <div className="max-w-6xl mx-auto my-10 px-4">
          <button
            className="bg-gray-700 text-white mb-5 px-3 py-1 rounded-md cursor-pointer flex gap-1 items-center active:scale-95"
            onClick={() => navigate('/')}
          >
            <ChevronLeft /> Back
          </button>
          <div className="flex flex-col gap-5">
            {data.map(product => (
              <ProductListViwe key={product.id} product={product} />
            ))}
          </div>
        </div>
      ) : (
        <div className="flex justify-center items-center h-[400px]">
          <video muted autoPlay loop>
            <source src={loading} />
          </video>
        </div>
      )}
    </div>
  );
};

export default CategoryProduct;
