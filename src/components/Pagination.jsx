import React from 'react';

const getPages = (current, total) => {
  const pages = [];
  if (total <= 5) {
    for (let i = 1; i <= total; i++) {
      pages.push(i);
    }
  } else {
    if (current <= 3) {
      pages.push(1, 2, 3, '...', total);
    } else if (current >= total - 2) {
      pages.push(1, '...', total - 2, total - 1, total);
    } else {
      pages.push(1, '...', current - 1, current, current + 1, '...', total);
    }
  }
  return pages;
};
const Pagination = ({ pagination, deynamicPage, handlePagination }) => {
  return (
    <div className="flex gap-2 justify-center items-center mt-6">
      <button
        disabled={pagination === 1}
        className={`${
          pagination === 1 ? 'bg-red-400' : 'bg-red-500'
        } text-white px-3 py-1 cursor-pointer rounded-md`}
        onClick={() => {
          handlePagination(pagination - 1);
          window.scrollTo(0, 0);
        }}
      >
        Prev
      </button>
      {getPages(pagination, deynamicPage).map((item, index) => {
        return (
          <span
            key={index}
            className={`cursor-pointer ${
              item === pagination ? 'font-semibold text-red-600' : ''
            }`}
            onClick={() => {
              typeof item === 'number' && handlePagination(item);
            }}
          >
            {item}
          </span>
        );
      })}
      <button
        disabled={pagination === deynamicPage}
        className={`${
          pagination === deynamicPage ? 'bg-red-400' : 'bg-red-500'
        } text-white px-3 py-1 cursor-pointer rounded-md`}
        onClick={() => {
          handlePagination(pagination + 1);
          window.scrollTo(0, 0);
        }}
      >
        Next
      </button>
    </div>
  );
};

export default Pagination;
