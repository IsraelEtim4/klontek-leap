import React from 'react';

const FilterNav = ({ categories, activeCategory, onFilter }) => {
  return (
    <ul className="flex gap-4 mb-6 flex-wrap">
      {categories.map((category) => (
        <li key={category}>
          <button
            onClick={() => onFilter(category)}
            className={`px-4 py-2 rounded ${
              activeCategory === category ? 'bg-blue-600' : 'bg-gray-200'
            }`}
          >
            {category}
          </button>
        </li>
      ))}
    </ul>
  );
};

export default FilterNav;
