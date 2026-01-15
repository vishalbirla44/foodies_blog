import React from 'react';
import Hero from '../components/Hero';
import RecipeCard from '../components/RecipeCard';
import BlogCard from '../components/BlogCard';

const Home = () => {
  const featuredRecipes = [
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
    }
  ];

  const latestBlogs = [
    {
      id: 1,
      title: "The Secret to Perfect Homemade Pasta",
      excerpt: "Learn the traditional techniques passed down through generations for making the silkiest, most delicious pasta right in your own kitchen.",
      image: "https://public.youware.com/users-website-assets/prod/a8c07972-d431-432c-adad-91e34f7c6732/f0084d78072a4675af08630dab67c854.jpg",
      date: "Oct 12, 2023",
      author: "Chef Mario"
    },
    {
      id: 2,
      title: "5 Superfoods to Boost Your Immunity",
      excerpt: "Discover the power of nature's finest ingredients that can help strengthen your immune system and keep you healthy all year round.",
      image: "https://public.youware.com/users-website-assets/prod/a8c07972-d431-432c-adad-91e34f7c6732/4a44c2730d114d4bb1dca2813a09d1ce.jpg",
      date: "Oct 10, 2023",
      author: "Dr. Sarah Lee"
    }
  ];

  const handleSubscribe = (e) => {
    e.preventDefault();
    alert("Thank you for subscribing! You will receive our latest updates soon.");
  };

  return (
    <div className="min-h-screen bg-gray-50">
      <Hero />
      
      {/* Featured Recipes Section */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
        <div className="flex justify-between items-end mb-8">
          <div>
            <h2 className="text-3xl font-bold text-gray-900">Featured Recipes</h2>
            <p className="text-gray-600 mt-2">Hand-picked favorites just for you</p>
          </div>
          <a href="/recipes" className="text-orange-500 font-semibold hover:text-orange-600 hidden md:block">View All Recipes →</a>
        </div>
        
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {featuredRecipes.map(recipe => (
            <RecipeCard key={recipe.id} {...recipe} />
          ))}
        </div>
        
        <div className="mt-8 text-center md:hidden">
          <a href="/recipes" className="text-orange-500 font-semibold hover:text-orange-600">View All Recipes →</a>
        </div>
      </section>

      {/* Latest Blogs Section */}
      <section className="bg-white py-16">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <h2 className="text-3xl font-bold text-gray-900 mb-8 text-center">Latest from the Blog</h2>
          <div className="max-w-4xl mx-auto">
            {latestBlogs.map(blog => (
              <BlogCard key={blog.id} {...blog} />
            ))}
          </div>
          <div className="text-center mt-8">
            <a href="/blog" className="inline-block border-2 border-orange-500 text-orange-500 px-8 py-3 rounded-full font-semibold hover:bg-orange-500 hover:text-white transition-colors">
              Read More Stories
            </a>
          </div>
        </div>
      </section>

      {/* Newsletter Section */}
      <section className="bg-orange-500 py-16">
        <div className="max-w-4xl mx-auto px-4 text-center text-white">
          <h2 className="text-3xl font-bold mb-4">Join Our Foodie Community</h2>
          <p className="text-lg mb-8 opacity-90">Get weekly recipes, cooking tips, and exclusive content delivered straight to your inbox.</p>
          <form onSubmit={handleSubscribe} className="flex flex-col sm:flex-row gap-4 justify-center max-w-lg mx-auto">
            <input 
              type="email" 
              placeholder="Enter your email" 
              required
              className="px-6 py-3 rounded-full text-gray-900 focus:outline-none focus:ring-2 focus:ring-white w-full"
            />
            <button type="submit" className="bg-gray-900 text-white px-8 py-3 rounded-full font-bold hover:bg-gray-800 transition-colors shadow-lg">
              Subscribe
            </button>
          </form>
        </div>
      </section>
    </div>
  );
};

export default Home;
