'use client';

import React from 'react';
import Link from 'next/link';
import { useSelector } from 'react-redux';
import { Menu, User, Bell } from 'lucide-react';

export default function Navbar() {
  const { isAuthenticated, user } = useSelector((state) => state.auth);

  return (
    <nav className="fixed top-0 left-0 right-0 z-50 glass-morphism border-b border-gray-200">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between items-center h-20">
          {/* Logo */}
          <div className="flex-shrink-0 flex items-center">
            <Link href="/" className="text-2xl font-bold text-gold">
              WedPlan AI
            </Link>
          </div>

          {/* Desktop Nav */}
          <div className="hidden md:flex items-center space-x-8">
            <Link href="/destinations" className="text-gray-700 hover:text-primary transition-colors">
              Destinations
            </Link>
            <Link href="/themes" className="text-gray-700 hover:text-primary transition-colors">
              Themes
            </Link>
            <Link href="/vendors" className="text-gray-700 hover:text-primary transition-colors">
              Vendors
            </Link>
            
            {isAuthenticated ? (
              <div className="flex items-center space-x-4">
                <button className="p-2 text-gray-500 hover:text-primary">
                  <Bell size={20} />
                </button>
                <Link href="/dashboard" className="flex items-center space-x-2 p-2 rounded-full border border-gray-200 hover:shadow-md transition-shadow">
                  <User size={20} className="text-gray-600" />
                  <span className="text-sm font-medium">{user?.name || 'Account'}</span>
                </Link>
              </div>
            ) : (
              <div className="flex items-center space-x-4">
                <Link href="/login" className="text-gray-700 hover:text-primary font-medium">
                  Login
                </Link>
                <Link 
                  href="/planning" 
                  className="px-6 py-2.5 bg-gold-btn text-white font-semibold rounded-full hover:shadow-lg transition-all transform hover:-translate-y-0.5"
                >
                  Start Planning
                </Link>
              </div>
            )}
          </div>

          {/* Mobile menu button */}
          <div className="md:hidden flex items-center">
            <button className="p-2 rounded-md text-gray-600">
              <Menu size={24} />
            </button>
          </div>
        </div>
      </div>
    </nav>
  );
}
