import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import { Menu, X, Utensils } from 'lucide-react';

const Navbar = () => {
  const [isOpen, setIsOpen] = useState(false);

  const handleSubscribe = () => {
    alert("Thank you for your interest! Please check our newsletter section in the footer to subscribe.");
  };

  return (
    <nav className="bg-white shadow-md sticky top-0 z-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between h-16">
          <div className="flex items-center">
            <Link to="/" className="flex items-center">
              <Utensils className="h-8 w-8 text-orange-500" />
              <span className="ml-2 text-xl font-bold text-gray-800">Foodies</span>
            </Link>
          </div>
          
          <div className="hidden md:flex items-center space-x-8">
            <Link to="/" className="text-gray-600 hover:text-orange-500 transition-colors">Home</Link>
            <Link to="/recipes" className="text-gray-600 hover:text-orange-500 transition-colors">Recipes</Link>
            <Link to="/health" className="text-gray-600 hover:text-orange-500 transition-colors">Health</Link>
            <Link to="/blog" className="text-gray-600 hover:text-orange-500 transition-colors">Blog</Link>
            <button onClick={handleSubscribe} className="bg-orange-500 text-white px-4 py-2 rounded-full hover:bg-orange-600 transition-colors">
              Subscribe
            </button>
          </div>

          <div className="md:hidden flex items-center">
            <button onClick={() => setIsOpen(!isOpen)} className="text-gray-600 hover:text-orange-500 focus:outline-none">
              {isOpen ? <X className="h-6 w-6" /> : <Menu className="h-6 w-6" />}
            </button>
          </div>
        </div>
      </div>

      {/* Mobile Menu */}
      {isOpen && (
        <div className="md:hidden bg-white border-t">
          <div className="px-2 pt-2 pb-3 space-y-1 sm:px-3">
            <Link to="/" onClick={() => setIsOpen(false)} className="block px-3 py-2 text-gray-600 hover:text-orange-500 hover:bg-gray-50 rounded-md">Home</Link>
            <Link to="/recipes" onClick={() => setIsOpen(false)} className="block px-3 py-2 text-gray-600 hover:text-orange-500 hover:bg-gray-50 rounded-md">Recipes</Link>
            <Link to="/health" onClick={() => setIsOpen(false)} className="block px-3 py-2 text-gray-600 hover:text-orange-500 hover:bg-gray-50 rounded-md">Health</Link>
            <Link to="/blog" onClick={() => setIsOpen(false)} className="block px-3 py-2 text-gray-600 hover:text-orange-500 hover:bg-gray-50 rounded-md">Blog</Link>
          </div>
        </div>
      )}
    </nav>
  );
};

export default Navbar;
