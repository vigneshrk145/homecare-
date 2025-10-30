'use client';

import React, { useState } from 'react';
import Button from '../ui/Button';

const Header: React.FC = () => {
  const [isMenuOpen, setIsMenuOpen] = useState(false);

  return (
    <div className="bg-white min-h-screen">
      {/* Navigation */}
      <nav className="flex items-center justify-between px-6 lg:px-12 py-4 bg-white">
        {/* Logo */}
        <div className="flex items-center space-x-2">
          <div className="w-8 h-8 bg-blue-500 rounded-full flex items-center justify-center">
            <span className="text-white font-bold text-sm">MS</span>
          </div>
          <span className="text-gray-800 font-semibold text-lg">MS Home</span>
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
          <Button size="sm" className="px-6 bg-blue-600 hover:bg-blue-700 text-white rounded-lg">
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
        <div className="md:hidden bg-white border-t">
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
      <div className="px-6 lg:px-12 py-12 max-w-7xl mx-auto">
        {/* Center Content */}
        <div className="text-center mb-16">
          <h1 className="text-4xl lg:text-6xl xl:text-7xl font-bold text-gray-900 leading-tight mb-2">
            Home Experts at
          </h1>
          <h1 className="text-4xl lg:text-6xl xl:text-7xl font-bold text-gray-900 leading-tight mb-8">
            Your{' '}
            <span className="inline-flex items-center">
              <span className="text-3xl lg:text-5xl xl:text-6xl mr-2">🏠</span>
              Door
            </span>
          </h1>
          <p className="text-lg lg:text-xl text-gray-600 leading-relaxed max-w-3xl mx-auto mb-16">
            Expert home services, delivered to your doorstep - get reliable handyman solution with ease. Fast, professional, and tailored to your needs.
          </p>
        </div>

        {/* Three Grid Layout - Exact Design Match */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-4 max-w-5xl mx-auto">
          {/* First Grid - Large Left Image (spans 2 rows) */}
          <div className="md:col-span-2 md:row-span-2 relative rounded-xl overflow-hidden h-64 md:h-80 group cursor-pointer">
            <img 
              src="/firstimage.webp" 
              alt="Skilled Expert - Appliance Repair Service"
              className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300"
            />
            <div className="absolute inset-0 bg-black/40"></div>
            <div className="absolute bottom-6 left-6 text-white">
              <h3 className="text-xl font-bold">Skilled Experts,</h3>
              <h3 className="text-xl font-bold">Reliable Service</h3>
            </div>
          </div>

          {/* Second Grid - Top Right */}
          <div className="relative rounded-xl overflow-hidden h-32 md:h-36 group cursor-pointer">
            <img 
              src="/secondheader.avif" 
              alt="Fast Booking - Living Room Cleaning Service"
              className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300"
            />
            <div className="absolute inset-0 bg-black/40"></div>
            <div className="absolute bottom-4 left-4 text-white">
              <h3 className="text-lg font-semibold">Fast Booking,</h3>
              <h3 className="text-lg font-semibold">Instant Help</h3>
            </div>
          </div>

          {/* Third Grid - Bottom Left (Customer Satisfaction) */}
          <div className="relative rounded-xl overflow-hidden h-48 bg-blue-500 flex flex-col justify-center items-center text-white p-6">
            {/* Customer Avatars */}
            <div className="flex -space-x-2 mb-4">
              <div className="w-10 h-10 rounded-full bg-orange-400 border-2 border-white flex items-center justify-center">
                <span className="text-sm text-white">�</span>
              </div>
              <div className="w-10 h-10 rounded-full bg-blue-600 border-2 border-white flex items-center justify-center">
                <span className="text-sm text-white">�</span>
              </div>
              <div className="w-10 h-10 rounded-full bg-green-500 border-2 border-white flex items-center justify-center">
                <span className="text-sm text-white">✓</span>
              </div>
            </div>
            
            {/* Percentage */}
            <div className="text-4xl font-bold mb-2">98%</div>
            <div className="text-base text-center">Customer Satisfaction</div>
          </div>

          {/* Fourth Grid - Bottom Right */}
          <div className="relative rounded-xl overflow-hidden h-48 group cursor-pointer">
            <img 
              src="/thirdheader.avif" 
              alt="Safe & Easy - Professional Cleaning Service"
              className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300"
            />
            <div className="absolute inset-0 bg-black/40"></div>
            <div className="absolute bottom-4 left-4 text-white">
              <h3 className="text-lg font-semibold">Safe, Easy,</h3>
              <h3 className="text-lg font-semibold">On-Demand</h3>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Header;