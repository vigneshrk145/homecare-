'use client';

import React, { useState } from 'react';
import Button from '../ui/Button';

const Header: React.FC = () => {
  const [isMenuOpen, setIsMenuOpen] = useState(false);

  return (
    <div className="bg-gray-50 pb-16">
      {/* Navigation */}
      <nav className="flex items-center justify-between px-6 lg:px-12 py-4 bg-gray-50">
        {/* Logo */}
        <div className="flex items-center space-x-2">
          <div className="w-10 h-10 bg-teal-600 rounded-full flex items-center justify-center">
            <span className="text-white font-bold text-sm">🏠</span>
          </div>
          <span className="text-gray-800 font-bold text-xl">MS</span>
          <span className="text-gray-600 font-normal text-xl">Home</span>
        </div>

        {/* Navigation Links */}
        <div className="hidden md:flex items-center space-x-8">
          <a href="#" className="text-gray-700 hover:text-blue-600 font-medium transition-colors">
            Home
          </a>
          <div className="relative group">
            <a href="#" className="text-gray-700 hover:text-blue-600 font-medium transition-colors flex items-center">
              Category
              <svg className="w-4 h-4 ml-1" fill="currentColor" viewBox="0 0 20 20">
                <path fillRule="evenodd" d="M5.293 7.293a1 1 0 011.414 0L10 10.586l3.293-3.293a1 1 0 111.414 1.414l-4 4a1 1 0 01-1.414 0l-4-4a1 1 0 010-1.414z" clipRule="evenodd" />
              </svg>
            </a>
          </div>
          <a href="#" className="text-gray-700 hover:text-blue-600 font-medium transition-colors">
            About Us
          </a>
          <a href="#" className="text-gray-700 hover:text-blue-600 font-medium transition-colors">
            Contact
          </a>
        </div>

        {/* Right side - Search and Login */}
        <div className="flex items-center space-x-4">
          <button className="p-2 text-gray-600 hover:text-blue-600 transition-colors">
            <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z" />
            </svg>
          </button>
          <Button size="sm" className="px-6 py-2 bg-blue-600 hover:bg-blue-700 text-white rounded-lg font-medium">
            Login
          </Button>
        </div>

        {/* Mobile menu button */}
        <div className="md:hidden">
          <button
            onClick={() => setIsMenuOpen(!isMenuOpen)}
            className="inline-flex items-center justify-center p-2 rounded-md text-gray-400 hover:text-gray-500 hover:bg-gray-100 focus:outline-none focus:ring-2 focus:ring-inset focus:ring-blue-500"
          >
            <svg
              className={`${isMenuOpen ? 'hidden' : 'block'} h-6 w-6`}
              xmlns="http://www.w3.org/2000/svg"
              fill="none"
              viewBox="0 0 24 24"
              stroke="currentColor"
            >
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 6h16M4 12h16M4 18h16" />
            </svg>
            <svg
              className={`${isMenuOpen ? 'block' : 'hidden'} h-6 w-6`}
              xmlns="http://www.w3.org/2000/svg"
              fill="none"
              viewBox="0 0 24 24"
              stroke="currentColor"
            >
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
            </svg>
          </button>
        </div>
      </nav>

      {/* Mobile Navigation */}
      {isMenuOpen && (
        <div className="md:hidden bg-gray-50 border-t">
          <div className="px-2 pt-2 pb-3 space-y-1 sm:px-3">
            <a href="#" className="text-gray-900 hover:text-blue-600 block px-3 py-2 rounded-md text-base font-medium">
              Home
            </a>
            <a href="#" className="text-gray-500 hover:text-blue-600 block px-3 py-2 rounded-md text-base font-medium">
              Category
            </a>
            <a href="#" className="text-gray-500 hover:text-blue-600 block px-3 py-2 rounded-md text-base font-medium">
              About Us
            </a>
            <a href="#" className="text-gray-500 hover:text-blue-600 block px-3 py-2 rounded-md text-base font-medium">
              Contact
            </a>
            <div className="px-3 py-2">
              <Button variant="primary" size="sm" className="w-full">
                Login
              </Button>
            </div>
          </div>
        </div>
      )}

      {/* Main Content Section */}
      <div className="px-6 lg:px-12 py-8 max-w-7xl mx-auto">
        {/* Center Content */}
        <div className="text-center mb-12">
          <h1 className="text-4xl lg:text-5xl xl:text-6xl font-bold text-gray-900 leading-tight mb-2">
            Home Experts at
          </h1>
          <h1 className="text-4xl lg:text-5xl xl:text-6xl font-bold text-gray-900 leading-tight mb-6">
            Your{' '}
            <span className="inline-flex items-center">
              <span className="text-3xl lg:text-4xl xl:text-5xl mr-2">🏠</span>
              Door
            </span>
          </h1>
          <p className="text-base lg:text-lg text-gray-600 leading-relaxed max-w-2xl mx-auto mb-12">
            Expert home services, delivered to your doorstep - get reliable handyman solution with ease. Fast, professional, and tailored to your needs.
          </p>
        </div>

        {/* Three Grid Images - Full Width 12 Column Layout */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-4 w-full">
          {/* Left Large Card - Skilled Experts (Appliance Repair) */}
          <div className="lg:col-span-6 bg-white rounded-2xl shadow-sm overflow-hidden">
            <div className="relative h-64 lg:h-72">
              <img 
                src="/firstimage.webp" 
                alt="Skilled Expert - Appliance Repair Service"
                className="w-full h-full object-cover"
              />
              <div className="absolute bottom-4 left-4">
                <div className="bg-black bg-opacity-75 text-white px-4 py-2 rounded-lg">
                  <h3 className="font-semibold text-sm text-white leading-tight">Skilled Experts,</h3>
                  <p className="text-sm text-white opacity-90">Reliable Service</p>
                </div>
              </div>
            </div>
          </div>

          {/* Right Column with Stacked Cards */}
          <div className="lg:col-span-6 flex flex-col gap-4">
            {/* Top Right Card - Fast Booking (Furniture Cleaning) */}
            <div className="bg-white rounded-2xl shadow-sm overflow-hidden flex-1">
              <div className="relative h-32 lg:h-36">
                <img 
                  src="/secondheader.avif" 
                  alt="Fast Booking - Furniture Cleaning Service"
                  className="w-full h-full object-cover"
                />
                <div className="absolute bottom-3 left-3">
                  <div className="bg-black bg-opacity-75 text-white px-3 py-2 rounded-lg">
                    <h3 className="font-semibold text-sm text-white leading-tight">Fast Booking,</h3>
                    <p className="text-xs text-white opacity-90">Instant Help</p>
                  </div>
                </div>
              </div>
            </div>

            {/* Bottom Row - Customer Satisfaction and Safe Service */}
            <div className="grid grid-cols-2 gap-4 flex-1">
              {/* Customer Satisfaction Card */}
              <div className="bg-blue-500 rounded-2xl p-4 text-white flex flex-col justify-center">
                <div className="flex items-center space-x-1 mb-2">
                  <div className="flex -space-x-1">
                    <div className="w-4 h-4 bg-orange-400 rounded-full border-2 border-white"></div>
                    <div className="w-4 h-4 bg-green-400 rounded-full border-2 border-white"></div>
                    <div className="w-4 h-4 bg-red-400 rounded-full border-2 border-white"></div>
                  </div>
                </div>
                <h2 className="text-2xl lg:text-3xl font-bold mb-1">98%</h2>
                <p className="text-xs opacity-90">Customer Satisfaction</p>
              </div>

              {/* Safe Service Card */}
              <div className="bg-white rounded-2xl shadow-sm overflow-hidden">
                <div className="relative h-32 lg:h-36">
                  <img 
                    src="/thirdheader.avif" 
                    alt="Safe & Easy - Professional Cleaning Service"
                    className="w-full h-full object-cover"
                  />
                  <div className="absolute bottom-3 left-3">
                    <div className="bg-black bg-opacity-75 text-white px-3 py-2 rounded-lg">
                      <h3 className="font-semibold text-xs text-white leading-tight">Safe, Easy,</h3>
                      <p className="text-xs text-white opacity-90">On-Demand</p>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Header;