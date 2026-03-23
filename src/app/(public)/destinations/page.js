'use client';

import React, { useState } from 'react';
import Navbar from '@/components/layout/Navbar';
import Card from '@/components/ui/Card';
import { Search, MapPin, Grid, List } from 'lucide-react';

const DESTINATIONS = [
  { id: 1, title: 'Bali, Indonesia', subtitle: 'Tropical Paradise', image: 'https://images.unsplash.com/photo-1537996194471-e657df975ab4', rating: 4.9, badge: 'Popular' },
  { id: 2, title: 'Santorini, Greece', subtitle: 'Mediterranean Bliss', image: 'https://images.unsplash.com/photo-1570077188670-e3a8d69ac5ff', rating: 5.0, badge: 'Luxury' },
  { id: 3, title: 'Udaipur, India', subtitle: 'Royal Heritage', image: 'https://images.unsplash.com/photo-1590050752117-23a9d7fc20ec', rating: 4.8, badge: 'Cultural' },
  { id: 4, title: 'Amalfi Coast, Italy', subtitle: 'Coastal Elegance', image: 'https://images.unsplash.com/photo-1533105079780-92b9be482077', rating: 4.9, badge: 'Romantic' },
];

export default function SearchPage() {
  return (
    <main className="min-h-screen bg-muted/30">
      <Navbar />
      
      <div className="max-w-7xl mx-auto px-4 py-32">
        <div className="bg-white rounded-[2.5rem] p-8 shadow-sm border border-gray-100 mb-12 flex flex-col md:flex-row items-center space-y-4 md:space-y-0 md:space-x-4">
          <div className="flex-1 relative">
            <Search className="absolute left-4 top-1/2 -translate-y-1/2 text-gray-400" size={20} />
            <input 
              type="text" 
              placeholder="Search worldwide destinations..."
              className="w-full pl-12 pr-6 py-4 bg-gray-50 rounded-2xl border-none outline-none focus:ring-2 focus:ring-primary"
            />
          </div>
          <div className="flex items-center space-x-2 bg-gray-50 px-6 py-4 rounded-2xl">
            <MapPin className="text-gray-400" size={20} />
            <span className="text-gray-700 font-bold">Worldwide</span>
          </div>
          <button className="bg-gold-btn px-10 py-4 rounded-2xl text-white font-bold shadow-lg">
            Search
          </button>
        </div>

        <div className="flex justify-between items-center mb-8">
          <h2 className="text-2xl font-bold">128 Magical Locations Found</h2>
          <div className="flex items-center space-x-4">
            <button className="p-2 bg-white rounded-lg shadow-sm text-primary border border-gray-100"><Grid size={20} /></button>
            <button className="p-2 bg-gray-100 rounded-lg text-gray-400"><List size={20} /></button>
          </div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
          {DESTINATIONS.map((dest) => (
            <Card key={dest.id} {...dest} />
          ))}
        </div>
      </div>
    </main>
  );
}
