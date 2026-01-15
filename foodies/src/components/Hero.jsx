import React from 'react';
import { Link } from 'react-router-dom';

const Hero = () => {
  return (
    <div className="relative bg-gray-900 h-[500px] flex items-center">
      <div className="absolute inset-0 overflow-hidden">
        <img 
          src="https://public.youware.com/users-website-assets/prod/a8c07972-d431-432c-adad-91e34f7c6732/160920e3d6254decaeab7f1b0fc1f8b8.jpg" 
          alt="Food Spread" 
          className="w-full h-full object-cover opacity-40"
        />
      </div>
      <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
        <h1 className="text-4xl md:text-6xl font-extrabold text-white mb-6 tracking-tight">
          Taste the <span className="text-orange-500">Extraordinary</span>
        </h1>
        <p className="text-xl text-gray-300 mb-8 max-w-2xl mx-auto">
          Explore a world of flavors with our curated recipes, health tips, and culinary stories designed for food lovers like you.
        </p>
        <div className="flex justify-center space-x-4">
          <Link to="/recipes" className="bg-orange-500 text-white px-8 py-3 rounded-full font-semibold hover:bg-orange-600 transition-colors shadow-lg hover:shadow-orange-500/30">
            Explore Recipes
          </Link>
          <Link to="/blog" className="bg-white text-gray-900 px-8 py-3 rounded-full font-semibold hover:bg-gray-100 transition-colors shadow-lg">
            Read Our Blog
          </Link>
        </div>
      </div>
    </div>
  );
};

export default Hero;
