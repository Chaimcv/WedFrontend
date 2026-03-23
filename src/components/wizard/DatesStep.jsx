'use client';

import React, { useState } from 'react';
import { useDispatch, useSelector } from 'react-redux';
import { setDates, nextStep, prevStep } from '@/store/slices/weddingSlice';
import Button from '@/components/ui/Button';
import { Calendar } from 'lucide-react';

export default function DatesStep() {
  const dispatch = useDispatch();
  const savedDates = useSelector((state) => state.wedding.weddingData.dates);
  const [dates, setLocalDates] = useState(savedDates);

  const handleContinue = () => {
    dispatch(setDates(dates));
    dispatch(nextStep());
  };

  return (
    <div className="max-w-4xl mx-auto py-12 px-4">
      <div className="text-center mb-12">
        <h2 className="text-4xl font-bold mb-4">When will the magic happen?</h2>
        <p className="text-gray-600 text-lg">Pick your preferred dates for the destination wedding.</p>
      </div>

      <div className="bg-white rounded-[2.5rem] p-8 shadow-xl border border-gray-100 grid grid-cols-1 md:grid-cols-3 gap-8 mb-12">
        <div className="space-y-4">
          <label className="text-sm font-bold text-gray-500 uppercase tracking-wider block">Arrival Date</label>
          <div className="relative">
            <Calendar className="absolute left-4 top-1/2 -translate-y-1/2 text-primary" size={20} />
            <input 
              type="date" 
              className="w-full pl-12 pr-4 py-4 bg-gray-50 rounded-2xl border-none focus:ring-2 focus:ring-primary"
              value={dates.arrival || ''}
              onChange={(e) => setLocalDates({...dates, arrival: e.target.value})}
            />
          </div>
        </div>

        <div className="space-y-4">
          <label className="text-sm font-bold text-gray-500 uppercase tracking-wider block">Wedding Day</label>
          <div className="relative">
            <Calendar className="absolute left-4 top-1/2 -translate-y-1/2 text-primary" size={20} />
            <input 
              type="date" 
              className="w-full pl-12 pr-4 py-4 bg-gray-50 rounded-2xl border-none focus:ring-2 focus:ring-primary shadow-inner"
              value={dates.wedding || ''}
              onChange={(e) => setLocalDates({...dates, wedding: e.target.value})}
            />
          </div>
        </div>

        <div className="space-y-4">
          <label className="text-sm font-bold text-gray-500 uppercase tracking-wider block">Departure Date</label>
          <div className="relative">
            <Calendar className="absolute left-4 top-1/2 -translate-y-1/2 text-primary" size={20} />
            <input 
              type="date" 
              className="w-full pl-12 pr-4 py-4 bg-gray-50 rounded-2xl border-none focus:ring-2 focus:ring-primary"
              value={dates.departure || ''}
              onChange={(e) => setLocalDates({...dates, departure: e.target.value})}
            />
          </div>
        </div>
      </div>

      <div className="flex justify-between items-center max-w-sm mx-auto">
        <Button variant="ghost" onClick={() => dispatch(prevStep())}>Back</Button>
        <Button 
          disabled={!dates.arrival || !dates.wedding || !dates.departure}
          onClick={handleContinue}
          className="px-12 py-4"
        >
          Continue
        </Button>
      </div>
    </div>
  );
}
