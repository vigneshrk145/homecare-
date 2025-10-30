import React from 'react';

interface ServiceCardProps {
  title: string;
  image: string;
  bgColor: string;
  borderColor: string;
}

const ServiceCard: React.FC<ServiceCardProps> = ({ title, image, bgColor, borderColor }) => {
  return (
    <div className={`relative rounded-xl overflow-hidden ${borderColor} border-4 min-w-[280px] h-[220px] flex-shrink-0 shadow-lg cursor-pointer transition-transform hover:scale-105`}>
      <div className="relative w-full h-full">
        <img 
          src={image} 
          alt={title}
          className="w-full h-full object-cover"
        />
        <div className="absolute top-4 left-4">
          <span className={`${bgColor} text-gray-800 px-4 py-2 rounded-lg text-base font-semibold shadow-sm`}>
            {title}
          </span>
        </div>
      </div>
    </div>
  );
};

const ServicesSection: React.FC = () => {
  const services = [
    {
      title: 'Cleaning Service',
      image: '/cleaning service.avif',
      bgColor: 'bg-blue-500 text-white',
      borderColor: 'border-blue-500'
    },
    {
      title: 'Kitchen Service',
      image: '/kitchenservice.avif',
      bgColor: 'bg-orange-500 text-white',
      borderColor: 'border-orange-500'
    },
    {
      title: 'Bathroom Service',
      image: '/bathroomcleaning.avif',
      bgColor: 'bg-yellow-500 text-white',
      borderColor: 'border-yellow-500'
    },
    {
      title: 'Home Service',
      image: '/homeservice.avif',
      bgColor: 'bg-purple-500 text-white',
      borderColor: 'border-purple-500'
    },
    {
      title: 'Garden Service',
      image: '/gardenservice.avif',
      bgColor: 'bg-green-500 text-white',
      borderColor: 'border-green-500'
    },
  ];

  return (
    <section className="py-16 lg:py-20 bg-blue-50">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <div className="mb-8">
          <div className="flex items-center mb-4">
            <div className="w-6 h-6 bg-gray-800 rounded flex items-center justify-center mr-2">
              <span className="text-white text-xs font-bold">+</span>
            </div>
            <span className="text-sm font-medium text-gray-600">
              Our Service
            </span>
          </div>
          <div className="flex flex-col lg:flex-row lg:items-start lg:justify-between">
            <div className="lg:flex-1">
              <h2 className="text-2xl lg:text-3xl font-bold text-gray-900 mb-4">
                Home care<br />essentials
              </h2>
            </div>
            <div className="lg:flex-1 lg:ml-8">
              <p className="text-gray-700 text-sm leading-relaxed">
                Explore Space home care essentials - expert cleaning,<br />
                plumbing, AC maintenance, and much more, fast,<br />
                flexible doorstep service.
              </p>
            </div>
          </div>
        </div>

        {/* Services Horizontal Scroll */}
        <div className="overflow-x-auto scrollbar-hide">
          <div className="flex gap-3 pb-4" style={{ width: 'max-content' }}>
            {services.map((service, index) => (
              <ServiceCard 
                key={index}
                title={service.title}
                image={service.image}
                bgColor={service.bgColor}
                borderColor={service.borderColor}
              />
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};

export default ServicesSection;