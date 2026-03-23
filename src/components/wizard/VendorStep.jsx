'use client';

import React, { useState } from 'react';
import { useDispatch, useSelector } from 'react-redux';
import { addVendor, removeVendor, nextStep, prevStep } from '@/store/slices/weddingSlice';
import Button from '@/components/ui/Button';
import Card from '@/components/ui/Card';
import { Search, Filter } from 'lucide-react';

const VENDORS = [
  { id: 101, title: 'Elite Catering', subtitle: 'Gourmet World Cuisine', category: 'Catering', price: '$5,000', rating: 4.9, image: 'https://images.unsplash.com/photo-1555244162-803834f70033' },
  { id: 102, title: 'Dream Frames', subtitle: 'Cinematic Photography', category: 'Photography', price: '$3,500', rating: 5.0, image: 'https://images.unsplash.com/photo-1537633552985-df8429e8048b' },
  { id: 103, title: 'Floral Fantasy', subtitle: 'Bespoke Decor', category: 'Decor', price: '$4,000', rating: 4.8, image: 'https://images.unsplash.com/photo-1519225495810-758951205080' },
  { id: 104, title: 'Vibe Entertainment', subtitle: 'Live Bands & DJs', category: 'Music', price: '$2,500', rating: 4.7, image: 'https://images.unsplash.com/photo-1533174072545-7a4b6ad7a6c3' },
];

export default function VendorStep() {
  const dispatch = useDispatch();
  const selectedVendors = useSelector((state) => state.wedding.weddingData.vendors);
  const [filter, setFilter] = useState('All');

  const isSelected = (id) => selectedVendors.some(v => v.id === id);

  const toggleVendor = (vendor) => {
    if (isSelected(vendor.id)) {
      dispatch(removeVendor(vendor.id));
    } else {
      dispatch(addVendor(vendor));
    }
  };

  return (
    <div className="max-w-7xl mx-auto py-12 px-4">
      <div className="flex flex-col md:flex-row justify-between items-center mb-12 space-y-6 md:space-y-0">
        <div className="text-left">
          <h2 className="text-4xl font-bold mb-2">Select Your Vendors</h2>
          <p className="text-gray-600">Choose the best professionals to bring your vision to life.</p>
        </div>
        
        <div className="flex items-center space-x-4">
          <div className="relative">
            <Search className="absolute left-4 top-1/2 -translate-y-1/2 text-gray-400" size={18} />
            <input 
              type="text" 
              placeholder="Search vendors..."
              className="pl-12 pr-6 py-3 bg-white border border-gray-200 rounded-full focus:ring-2 focus:ring-primary outline-none text-sm w-64"
            />
          </div>
          <Button variant="outline" className="flex items-center space-x-2">
            <Filter size={18} />
            <span>Filter</span>
          </Button>
        </div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8 mb-12">
        {VENDORS.map((vendor) => (
          <div key={vendor.id} className="relative">
            <Card 
              {...vendor}
              badge={vendor.category}
              onClick={() => toggleVendor(vendor)}
            />
            {isSelected(vendor.id) && (
              <div className="absolute inset-0 bg-primary/10 border-4 border-primary rounded-[2rem] pointer-events-none flex items-center justify-center">
                <div className="bg-primary text-white w-10 h-10 rounded-full flex items-center justify-center font-bold shadow-lg">
                  ✓
                </div>
              </div>
            )}
          </div>
        ))}
      </div>

      <div className="flex justify-between items-center max-w-sm mx-auto">
        <Button variant="ghost" onClick={() => dispatch(prevStep())}>Back</Button>
        <Button 
          onClick={() => dispatch(nextStep())}
          className="px-12 py-4"
        >
          Final Review
        </Button>
      </div>
    </div>
  );
}
