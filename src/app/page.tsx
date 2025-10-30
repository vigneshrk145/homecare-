'use client';

import React from 'react';
import { Header, ServicesSection, BookedServices } from '@/components/sections';

export default function Home() {
  return (
    <div className="min-h-screen bg-white">
      {/* Header Section */}
      <Header />

      {/* Services Section */}
      <ServicesSection />

      {/* Booked Services Section */}
      <BookedServices />

      {/* Footer */}
      <footer className="bg-gray-900 text-white py-16">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 md:grid-cols-4 gap-8">
            {/* Company Info */}
            <div className="col-span-1 md:col-span-2">
              <div className="flex items-center mb-4">
                <div className="w-8 h-8 bg-primary-600 rounded-full flex items-center justify-center mr-2">
                  <span className="text-white font-bold text-sm">MS</span>
                </div>
                <span className="text-xl font-semibold">MS Home</span>
              </div>
              <p className="text-gray-400 mb-6 max-w-md">
                Expert home services, delivered to your doorstep. Get reliable handyman solutions
                with ease. Fast, professional, and tailored to your needs.
              </p>
              <div className="flex space-x-4">
                <a href="#" className="text-gray-400 hover:text-white transition-colors">
                  <span className="sr-only">Facebook</span>
                  📘
                </a>
                <a href="#" className="text-gray-400 hover:text-white transition-colors">
                  <span className="sr-only">Twitter</span>
                  🐦
                </a>
                <a href="#" className="text-gray-400 hover:text-white transition-colors">
                  <span className="sr-only">Instagram</span>
                  📷
                </a>
              </div>
            </div>

            {/* Quick Links */}
            <div>
              <h3 className="text-lg font-semibold mb-4">Quick Links</h3>
              <ul className="space-y-2">
                <li><a href="#" className="text-gray-400 hover:text-white transition-colors">Home</a></li>
                <li><a href="#" className="text-gray-400 hover:text-white transition-colors">Services</a></li>
                <li><a href="#" className="text-gray-400 hover:text-white transition-colors">About Us</a></li>
                <li><a href="#" className="text-gray-400 hover:text-white transition-colors">Contact</a></li>
              </ul>
            </div>

            {/* Contact Info */}
            <div>
              <h3 className="text-lg font-semibold mb-4">Contact</h3>
              <ul className="space-y-2 text-gray-400">
                <li>📞 +91 98765 43210</li>
                <li>📧 info@mshome.com</li>
                <li>📍 123 Service Street, City, State 12345</li>
              </ul>
            </div>
          </div>

          <div className="border-t border-gray-800 mt-12 pt-8 text-center text-gray-400">
            <p>&copy; 2025 MS Home. All rights reserved.</p>
          </div>
        </div>
      </footer>
    </div>
  );
}
