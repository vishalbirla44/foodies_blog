import React from 'react';
import { Clock, Users, Heart } from 'lucide-react';

const RecipeCard = ({ title, image, time, servings, category }) => {
  return (
    <div className="bg-white rounded-xl shadow-lg overflow-hidden hover:shadow-xl transition-shadow duration-300 group">
      <div className="relative h-48 overflow-hidden">
        <img 
          src={image} 
          alt={title} 
          className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300"
        />
        <div className="absolute top-4 left-4 bg-orange-500 text-white text-xs font-bold px-3 py-1 rounded-full uppercase tracking-wide">
          {category}
        </div>
      </div>
      <div className="p-6">
        <h3 className="text-xl font-bold text-gray-800 mb-2 group-hover:text-orange-500 transition-colors">{title}</h3>
        <div className="flex items-center justify-between text-gray-500 text-sm mt-4">
          <div className="flex items-center">
            <Clock className="h-4 w-4 mr-1" />
            <span>{time}</span>
          </div>
          <div className="flex items-center">
            <Users className="h-4 w-4 mr-1" />
            <span>{servings} servings</span>
          </div>
          <button className="text-gray-400 hover:text-red-500 transition-colors">
            <Heart className="h-5 w-5" />
          </button>
        </div>
      </div>
    </div>
  );
};

export default RecipeCard;
