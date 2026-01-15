import React from 'react';
import BlogCard from '../components/BlogCard';

const Blog = () => {
  const blogs = [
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
    },
    {
      id: 3,
      title: "The Art of Food Photography",
      excerpt: "Tips and tricks for capturing mouth-watering food photos that will make your Instagram feed look professional.",
      image: "https://public.youware.com/users-website-assets/prod/a8c07972-d431-432c-adad-91e34f7c6732/a35897c958a041d6aaefd7058a30143f.jpg",
      date: "Oct 08, 2023",
      author: "Alex Camera"
    },
    {
      id: 4,
      title: "Breakfast Ideas for Busy Mornings",
      excerpt: "Quick, healthy, and delicious breakfast recipes that you can whip up in under 10 minutes.",
      image: "https://public.youware.com/users-website-assets/prod/a8c07972-d431-432c-adad-91e34f7c6732/8704cb5c1f814aa087330d3d6a44ba2f.jpg",
      date: "Oct 05, 2023",
      author: "Chef Jenny"
    }
  ];

  return (
    <div className="min-h-screen bg-gray-50 py-12">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-12">
          <h1 className="text-4xl font-bold text-gray-900 mb-4">Foodies Blog</h1>
          <p className="text-lg text-gray-600 max-w-2xl mx-auto">
            Stories, tips, and culinary adventures from our kitchen to yours.
          </p>
        </div>

        <div className="max-w-4xl mx-auto">
          {blogs.map(blog => (
            <BlogCard key={blog.id} {...blog} />
          ))}
        </div>

        <div className="flex justify-center mt-12">
          <nav className="flex space-x-2">
            <button className="px-4 py-2 border border-gray-300 rounded-md text-gray-500 hover:bg-gray-50">Previous</button>
            <button className="px-4 py-2 bg-orange-500 text-white rounded-md">1</button>
            <button className="px-4 py-2 border border-gray-300 rounded-md text-gray-700 hover:bg-gray-50">2</button>
            <button className="px-4 py-2 border border-gray-300 rounded-md text-gray-700 hover:bg-gray-50">3</button>
            <button className="px-4 py-2 border border-gray-300 rounded-md text-gray-500 hover:bg-gray-50">Next</button>
          </nav>
        </div>
      </div>
    </div>
  );
};

export default Blog;
