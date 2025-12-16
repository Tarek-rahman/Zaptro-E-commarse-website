import React, { useContext, useEffect } from 'react';
import { DataContext } from '../context/DataContext';
import 'slick-carousel/slick/slick.css';
import 'slick-carousel/slick/slick-theme.css';
import Slider from 'react-slick';
import { AiOutlineArrowLeft, AiOutlineArrowRight } from 'react-icons/ai';
import Category from './Category';

const Carousel = () => {
  const { facthAllProducts, data } = useContext(DataContext);
  useEffect(() => {
    facthAllProducts();
  }, []);
  const SamplePrevArrow = props => {
    const { className, style, onClick } = props;
    return (
      <div
        onClick={onClick}
        className={`arrow ${className}`}
        style={{ zIndex: 3 }}
      >
        <AiOutlineArrowLeft
          className="arrows"
          style={{
            ...style,
            borderRadius: '50px',
            backgroundColor: '#f53347',
            display: 'block',
            color: 'white',
            position: 'absolute',
            padding: '2px',
            left: '50px',
            top: '0px',
          }}
        />
      </div>
    );
  };
  const SampleNextArrow = props => {
    const { className, style, onClick } = props;
    return (
      <div
        onClick={onClick}
        className={`arrow ${className}`}
        style={{ zIndex: 3 }}
      >
        <AiOutlineArrowRight
          className="arrows"
          style={{
            ...style,
            borderRadius: '50px',
            backgroundColor: '#f53347',
            display: 'block',
            color: 'white',
            position: 'absolute',
            padding: '2px',
            right: '50px',
            top: '0px',
          }}
        />
      </div>
    );
  };
  let settings = {
    dots: false,
    autoplay: true,
    autoplaySpeed: 2000,
    infinite: true,
    pauseOnHover: false,
    speed: 500,
    slidesToShow: 1,
    slidesToScroll: 1,
    nextArrow: <SampleNextArrow to="Next" />,
    prevArrow: <SamplePrevArrow to="Prev" />,
  };
  return (
    <div>
      <Slider {...settings}>
        {data?.slice(0, 7)?.map(item => {
          return (
            <div className="bg-linear-to-r from-[#0f0c29] via-[#302b63] to-[#24243e] -z-10">
              <div className="flex flex-col md:flex-row my-22 md:my-0 gap-10 justify-center items-center h-[450px] px-4">
                <div className="md:space-y-6 space-y-3">
                  <h3 className="text-red-500 font-sans font-semibold text-sm">
                    Powering Your world with the best in Item
                  </h3>
                  <h1 className="text-2xl md:text-4xl font-bold md:w-[400px] line-clamp-3 uppercase text-white">
                    {item.author}
                  </h1>
                  <p className="md:w-[400px] line-clamp-3 text-gray-400 pr-7">
                    Lorem ipsum dolor sit amet consectetur adipisicing elit.
                    Quam reprehenderit mollitia assumenda dolorum optio,
                    accusantium natus, pariatur, error exercitationem veniam
                    eveniet molestias doloribus. Corrupti sunt voluptate rerum
                    velit hic ab.
                  </p>
                  <button className="bg-linear-to-r from-red-500 to-purple-500 text-white px-4 py-1 cursor-pointer mt-2 rounded-md active:scale-95">
                    Shop Now
                  </button>
                </div>
                <div>
                  <img
                    src={item.download_url}
                    alt={item.author}
                    className="rounded-full hover:scale-105 transition-all w-[360px] h-[360px] shadow-2xl shadow-red-400"
                  />
                </div>
              </div>
            </div>
          );
        })}
      </Slider>
      <Category />
    </div>
  );
};

export default Carousel;
