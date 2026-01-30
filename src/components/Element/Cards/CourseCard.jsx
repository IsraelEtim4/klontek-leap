import React from 'react';

const CourseCard = ({ title, image, description }) => {
  return (
    <div className="border rounded-lg p-4 shadow-md max-w-sm">
      <img src={image} alt={title} className=" mb-3" />
      <h3 className="text-lg font-bold">{title}</h3>
      <p className="text-sm text-gray-600">{description}</p>
    </div>
  );
};

export default CourseCard;
