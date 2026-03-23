'use client';

import React, { useState, useEffect } from 'react';
import { useDispatch, useSelector } from 'react-redux';
import { setGuestCount, nextStep, prevStep, updateEstimatedCost } from '@/store/slices/weddingSlice';
import Button from '@/components/ui/Button';
import { Users, Plus, Minus } from 'lucide-react';

export default function GuestStep() {
  const dispatch = useDispatch();
  const savedCount = useSelector((state) => state.wedding.weddingData.guestCount);
  const destination = useSelector((state) => state.wedding.weddingData.destination);
  const [count, setCount] = useState(savedCount || 50);

  // Simple cost logic for demo: $200 per guest + destination base
  useEffect(() => {
    const baseCost = destination?.title.includes('Santorini') ? 5000 : 3000;
    dispatch(updateEstimatedCost(baseCost + (count * 200)));
  }, [count, destination, dispatch]);

  const handleContinue = () => {
    dispatch(setGuestCount(count));
    dispatch(nextStep());
  };

  return (
    <div className="max-w-4xl mx-auto py-12 px-4">
      <div className="text-center mb-12">
        <h2 className="text-4xl font-bold mb-4">How many guests will celebrate with you?</h2>
        <p className="text-gray-600 text-lg">This helps us filter suitable accommodations and venues in {destination?.title}.</p>
      </div>

      <div className="bg-white rounded-[2.5rem] p-12 shadow-xl border border-gray-100 flex flex-col items-center mb-12">
        <div className="bg-primary/10 p-4 rounded-full mb-8">
          <Users size={48} className="text-primary" />
        </div>

        <div className="flex items-center space-x-12">
          <button 
            onClick={() => setCount(Math.max(10, count - 10))}
            className="w-16 h-16 rounded-full border-2 border-gray-200 flex items-center justify-center text-gray-400 hover:border-primary hover:text-primary transition-all"
          >
            <Minus size={32} />
          </button>
          
          <div className="text-center">
            <span className="text-8xl font-black text-gray-900 leading-none">{count}</span>
            <p className="text-gray-500 font-bold uppercase tracking-[0.2em] mt-2">Guests</p>
          </div>

          <button 
            onClick={() => setCount(count + 10)}
            className="w-16 h-16 rounded-full border-2 border-gray-200 flex items-center justify-center text-gray-400 hover:border-primary hover:text-primary transition-all"
          >
            <Plus size={32} />
          </button>
        </div>
      </div>

      <div className="flex justify-between items-center max-w-sm mx-auto">
        <Button variant="ghost" onClick={() => dispatch(prevStep())}>Back</Button>
        <Button 
          onClick={handleContinue}
          className="px-12 py-4"
        >
          Confirm Guests
        </Button>
      </div>
    </div>
  );
}
