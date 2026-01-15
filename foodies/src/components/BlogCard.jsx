import React from 'react';
import { ArrowRight } from 'lucide-react';

const BlogCard = ({ title, excerpt, image, date, author }) => {
  return (
    <div className="flex flex-col md:flex-row bg-white rounded-xl shadow-md overflow-hidden hover:shadow-lg transition-shadow duration-300 mb-8">
      <div className="md:w-1/3 h-48 md:h-auto relative overflow-hidden">
        <img 
          src={image} 
          alt={title} 
          className="w-full h-full object-cover"
        />
      </div>
      <div className="p-6 md:w-2/3 flex flex-col justify-between">
        <div>
          <div className="flex items-center text-sm text-gray-500 mb-2">
            <span>{date}</span>
            <span className="mx-2">•</span>
            <span>{author}</span>
          </div>
          <h3 className="text-2xl font-bold text-gray-800 mb-3 hover:text-orange-500 transition-colors cursor-pointer">{title}</h3>
          <p className="text-gray-600 mb-4 line-clamp-2">{excerpt}</p>
        </div>
        <button className="flex items-center text-orange-500 font-semibold hover:text-orange-600 transition-colors self-start">
          Read More <ArrowRight className="ml-2 h-4 w-4" />
        </button>
      </div>
    </div>
  );
};

export default BlogCard;
