import React, { useEffect } from 'react';
import { useAppDispatch, useAppSelector } from '@/store/hooks';
import { fetchPosts } from '@/store/postsSlice';

interface ServiceCardProps {
  title: string;
  subtitle: string;
  rating: number;
  price: number;
  originalPrice: number;
  image: string;
}

const ServiceCard: React.FC<ServiceCardProps> = ({ title, subtitle, rating, price, originalPrice, image }) => {
  return (
    <div className="bg-white rounded-lg shadow-sm border border-gray-200 overflow-hidden hover:shadow-md transition-shadow duration-200">
      <div className="aspect-w-4 aspect-h-3">
        <img
          src={image}
          alt={title}
          className="w-full h-[140px] object-cover"
        />
      </div>
      <div className="p-4">
        <h3 className="text-sm font-medium text-gray-900 mb-1 line-clamp-1">
          {title}
        </h3>
        <p className="text-xs text-gray-600 mb-2 line-clamp-2">
          {subtitle}
        </p>
        
        <div className="flex items-center mb-2">
          <div className="flex items-center">
            {[...Array(5)].map((_, i) => (
              <svg
                key={i}
                className={`w-3 h-3 ${
                  i < Math.floor(rating) ? 'text-yellow-400' : 'text-gray-300'
                }`}
                fill="currentColor"
                viewBox="0 0 20 20"
              >
                <path d="M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.07 3.292a1 1 0 00.95.69h3.462c.969 0 1.371 1.24.588 1.81l-2.8 2.034a1 1 0 00-.364 1.118l1.07 3.292c.3.921-.755 1.688-1.54 1.118l-2.8-2.034a1 1 0 00-1.175 0l-2.8 2.034c-.784.57-1.838-.197-1.539-1.118l1.07-3.292a1 1 0 00-.364-1.118L2.98 8.72c-.783-.57-.38-1.81.588-1.81h3.461a1 1 0 00.951-.69l1.07-3.292z" />
              </svg>
            ))}
            <span className="text-xs text-gray-600 ml-1">{rating.toFixed(1)}</span>
          </div>
        </div>

        <div className="flex items-center space-x-2">
          <span className="text-xs text-gray-500 line-through">₹{originalPrice}</span>
          <span className="text-sm font-semibold text-blue-600">₹{price}</span>
        </div>
      </div>
    </div>
  );
};

const BookedServices: React.FC = () => {
  const dispatch = useAppDispatch();
  const { posts, loading, error } = useAppSelector((state) => state.posts);

  const serviceImages = [
    '/cleaning service.avif',
    '/homeservice.avif', 
    '/gardenservice.avif',
    '/kitchenservice.avif',
    '/bathroomcleaning.avif'
  ];

  const serviceNames = [
    'Artificial Grass Cleaning',
    'Home Service',
    'Garden Service', 
    'Kitchen Service',
    'Bathroom Cleaning'
  ];

  useEffect(() => {
    dispatch(fetchPosts());
  }, [dispatch]);

  // Convert posts to services format
  const services = posts.slice(0, 4).map((post, index) => ({
    id: post.id,
    title: post.title,
    subtitle: post.body.substring(0, 100) + '...', 
    rating: 4.2 + (Math.random() * 0.8),
    price: 550,
    originalPrice: 650,
    image: serviceImages[index % serviceImages.length],
  }));

  if (loading) {
    return (
      <section className="py-16 lg:py-20 bg-gray-50">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex items-center justify-between mb-8">
            <h2 className="text-xl font-bold text-gray-900">Most Booked Service</h2>
            <div className="animate-pulse bg-gray-300 h-6 w-16 rounded"></div>
          </div>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
            {[...Array(4)].map((_, i) => (
              <div key={i} className="animate-pulse bg-white rounded-lg p-4">
                <div className="bg-gray-300 h-[140px] rounded-lg mb-4"></div>
                <div className="space-y-2">
                  <div className="bg-gray-300 h-4 rounded w-3/4"></div>
                  <div className="bg-gray-300 h-3 rounded w-1/2"></div>
                  <div className="bg-gray-300 h-4 rounded w-1/3"></div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>
    );
  }

  if (error) {
    return (
      <section className="py-16 lg:py-20 bg-gray-50">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center text-red-600">
            <p>Error loading services: {error}</p>
          </div>
        </div>
      </section>
    );
  }

  return (
    <section className="py-16 lg:py-20 bg-gray-50">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <div className="flex items-center justify-between mb-8">
          <h2 className="text-xl font-bold text-gray-900">Most Booked Service</h2>
          <button className="text-sm text-blue-600 hover:text-blue-700 font-medium">
            See all
          </button>
        </div>

        {/* Services Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
          {services.map((service) => (
            <ServiceCard
              key={service.id}
              title={service.title}
              subtitle={service.subtitle}
              rating={service.rating}
              price={service.price}
              originalPrice={service.originalPrice}
              image={service.image}
            />
          ))}
        </div>
      </div>
    </section>
  );
};

export default BookedServices;