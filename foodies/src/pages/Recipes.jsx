import React from 'react';
import RecipeCard from '../components/RecipeCard';

const Recipes = () => {
  const recipes = [
    {
      id: 1,
      title: "Gourmet Beef Burger",
      image: "https://public.youware.com/users-website-assets/prod/a8c07972-d431-432c-adad-91e34f7c6732/a35897c958a041d6aaefd7058a30143f.jpg",
      time: "30 min",
      servings: 2,
      category: "Dinner"
    },
    {
      id: 2,
      title: "Fresh Berry Smoothie",
      image: "https://public.youware.com/users-website-assets/prod/a8c07972-d431-432c-adad-91e34f7c6732/8704cb5c1f814aa087330d3d6a44ba2f.jpg",
      time: "5 min",
      servings: 1,
      category: "Breakfast"
    },
    {
      id: 3,
      title: "Healthy Green Salad",
      image: "https://public.youware.com/users-website-assets/prod/a8c07972-d431-432c-adad-91e34f7c6732/4a44c2730d114d4bb1dca2813a09d1ce.jpg",
      time: "15 min",
      servings: 4,
      category: "Lunch"
    },
    {
      id: 4,
      title: "Classic Italian Pasta",
      image: "https://public.youware.com/users-website-assets/prod/a8c07972-d431-432c-adad-91e34f7c6732/f0084d78072a4675af08630dab67c854.jpg",
      time: "45 min",
      servings: 4,
      category: "Dinner"
    },
    {
      id: 5,
      title: "Avocado Toast",
      image: "https://public.youware.com/users-website-assets/prod/a8c07972-d431-432c-adad-91e34f7c6732/160920e3d6254decaeab7f1b0fc1f8b8.jpg",
      time: "10 min",
      servings: 1,
      category: "Breakfast"
    },
    {
      id: 6,
      title: "Grilled Chicken Salad",
      image: "https://public.youware.com/users-website-assets/prod/a8c07972-d431-432c-adad-91e34f7c6732/4a44c2730d114d4bb1dca2813a09d1ce.jpg",
      time: "25 min",
      servings: 2,
      category: "Lunch"
    }
  ];

  return (
    <div className="min-h-screen bg-gray-50 py-12">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-12">
          <h1 className="text-4xl font-bold text-gray-900 mb-4">Our Recipes</h1>
          <p className="text-lg text-gray-600 max-w-2xl mx-auto">
            Explore our collection of delicious recipes, from quick breakfasts to gourmet dinners.
          </p>
        </div>

        {/* Filters (Mock) */}
        <div className="flex flex-wrap justify-center gap-4 mb-12">
          {['All', 'Breakfast', 'Lunch', 'Dinner', 'Dessert', 'Healthy'].map((filter) => (
            <button 
              key={filter}
              className={`px-6 py-2 rounded-full text-sm font-semibold transition-colors ${
                filter === 'All' 
                  ? 'bg-orange-500 text-white' 
                  : 'bg-white text-gray-600 hover:bg-gray-100'
              }`}
            >
              {filter}
            </button>
          ))}
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {recipes.map(recipe => (
            <RecipeCard key={recipe.id} {...recipe} />
          ))}
        </div>
      </div>
    </div>
  );
};

export default Recipes;
