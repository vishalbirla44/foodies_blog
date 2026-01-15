import React from 'react';

const Health = () => {
  const healthTips = [
    {
      id: 1,
      title: "The Benefits of Hydration",
      content: "Staying hydrated is crucial for overall health. It helps regulate body temperature, keep joints lubricated, prevent infections, deliver nutrients to cells, and keep organs functioning properly. Being well-hydrated also improves sleep quality, cognition, and mood.",
      image: "https://public.youware.com/users-website-assets/prod/a8c07972-d431-432c-adad-91e34f7c6732/8704cb5c1f814aa087330d3d6a44ba2f.jpg"
    },
    {
      id: 2,
      title: "Why You Need More Fiber",
      content: "Fiber is essential for a healthy digestive system. It helps prevent constipation, lowers cholesterol levels, and helps control blood sugar levels. Good sources of fiber include whole grains, fruits, vegetables, beans, and nuts.",
      image: "https://public.youware.com/users-website-assets/prod/a8c07972-d431-432c-adad-91e34f7c6732/4a44c2730d114d4bb1dca2813a09d1ce.jpg"
    },
    {
      id: 3,
      title: "Balanced Diet Basics",
      content: "A balanced diet supplies the nutrients your body needs to work effectively. Without balanced nutrition, your body is more prone to disease, infection, fatigue, and low performance. Eat a variety of foods from all food groups to ensure you get all the necessary nutrients.",
      image: "https://public.youware.com/users-website-assets/prod/a8c07972-d431-432c-adad-91e34f7c6732/160920e3d6254decaeab7f1b0fc1f8b8.jpg"
    }
  ];

  return (
    <div className="min-h-screen bg-gray-50 py-12">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <h1 className="text-4xl font-bold text-gray-900 mb-4">Health & Wellness</h1>
          <p className="text-lg text-gray-600 max-w-2xl mx-auto">
            Expert advice and tips to help you live a healthier, happier life through better nutrition.
          </p>
        </div>

        <div className="space-y-16">
          {healthTips.map((tip, index) => (
            <div key={tip.id} className={`flex flex-col md:flex-row items-center gap-12 ${index % 2 === 1 ? 'md:flex-row-reverse' : ''}`}>
              <div className="w-full md:w-1/2">
                <img 
                  src={tip.image} 
                  alt={tip.title} 
                  className="w-full h-80 object-cover rounded-2xl shadow-lg"
                />
              </div>
              <div className="w-full md:w-1/2">
                <h2 className="text-3xl font-bold text-gray-800 mb-6">{tip.title}</h2>
                <p className="text-gray-600 text-lg leading-relaxed mb-6">
                  {tip.content}
                </p>
                <button className="text-orange-500 font-semibold hover:text-orange-600 text-lg">
                  Read Full Article →
                </button>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};

export default Health;
