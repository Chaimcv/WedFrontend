'use client';

import React, { useState } from 'react';
import { useDispatch, useSelector } from 'react-redux';
import { setDestination, nextStep } from '@/store/slices/weddingSlice';
import Card from '@/components/ui/Card';
import Button from '@/components/ui/Button';

const DESTINATIONS = [
  { id: 1, title: 'Bali, Indonesia', subtitle: 'Tropical Paradise', image: 'https://images.unsplash.com/photo-1537996194471-e657df975ab4', rating: 4.9, badge: 'Popular' },
  { id: 2, title: 'Santorini, Greece', subtitle: 'Mediterranean Bliss', image: 'https://images.unsplash.com/photo-1570077188670-e3a8d69ac5ff', rating: 5.0, badge: 'Luxury' },
  { id: 3, title: 'Udaipur, India', subtitle: 'Royal Heritage', image: 'https://images.unsplash.com/photo-1590050752117-23a9d7fc20ec', rating: 4.8, badge: 'Cultural' },
  { id: 4, title: 'Amalfi Coast, Italy', subtitle: 'Coastal Elegance', image: 'https://images.unsplash.com/photo-1533105079780-92b9be482077', rating: 4.9, badge: 'Romantic' },
];

export default function DestinationStep() {
  const dispatch = useDispatch();
  const selectedDestination = useSelector((state) => state.wedding.weddingData.destination);
  const [selectedId, setSelectedId] = useState(selectedDestination?.id);

  const handleSelect = (dest) => {
    setSelectedId(dest.id);
    dispatch(setDestination(dest));
  };

  return (
    <div className="max-w-6xl mx-auto py-12 px-4">
      <div className="text-center mb-12">
        <h2 className="text-4xl font-bold mb-4">Where do you imagine saying "I Do"?</h2>
        <p className="text-gray-600 text-lg">Choose a destination that reflects your love story.</p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-12">
        {DESTINATIONS.map((dest) => (
          <div 
            key={dest.id} 
            className={`transition-all ${selectedId === dest.id ? 'ring-4 ring-primary rounded-[2rem]' : ''}`}
          >
            <Card 
              {...dest} 
              onClick={() => handleSelect(dest)}
            />
          </div>
        ))}
      </div>

      <div className="flex justify-center">
        <Button 
          disabled={!selectedId}
          onClick={() => dispatch(nextStep())}
          className="px-12 py-4 text-lg"
        >
          Continue to Dates
        </Button>
      </div>
    </div>
  );
}
