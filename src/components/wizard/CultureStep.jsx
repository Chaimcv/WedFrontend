'use client';

import React, { useState } from 'react';
import { useDispatch, useSelector } from 'react-redux';
import { setReligionAndCulture, setFunctions, nextStep, prevStep } from '@/store/slices/weddingSlice';
import Button from '@/components/ui/Button';

const RELIGIONS = ['Hindu', 'Christian', 'Muslim', 'Sikh', 'Secular'];
const CULTURES = ['Indian', 'Western', 'Middle Eastern', 'Asian'];

const DEFAULT_FUNCTIONS = {
  Hindu: ['Engagement', 'Mehendi', 'Sangeet', 'Haldi', 'Main Wedding', 'Reception'],
  Christian: ['Rehearsal Dinner', 'Ceremony', 'Reception', 'Sunday Brunch'],
  Secular: ['Welcome Party', 'Ceremony', 'Cocktail Night', 'Gala Dinner'],
};

export default function CultureStep() {
  const dispatch = useDispatch();
  const { religion: savedRel, culture: savedCult } = useSelector((state) => state.wedding.weddingData);
  const [religion, setReligion] = useState(savedRel);
  const [culture, setCulture] = useState(savedCult);

  const handleContinue = () => {
    dispatch(setReligionAndCulture({ religion, culture }));
    // Auto-generate functions based on religion
    dispatch(setFunctions(DEFAULT_FUNCTIONS[religion] || DEFAULT_FUNCTIONS.Secular));
    dispatch(nextStep());
  };

  return (
    <div className="max-w-4xl mx-auto py-12 px-4">
      <div className="text-center mb-12">
        <h2 className="text-4xl font-bold mb-4">Tell us about your traditions</h2>
        <p className="text-gray-600 text-lg">We'll use this to recommend the perfect sequence of functions.</p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-12 mb-12">
        {/* Religion Selection */}
        <div className="space-y-6">
          <h3 className="text-xl font-bold text-primary border-b border-primary/20 pb-2">Religion</h3>
          <div className="grid grid-cols-2 gap-4">
            {RELIGIONS.map((rel) => (
              <button 
                key={rel}
                onClick={() => setReligion(rel)}
                className={`p-4 rounded-2xl border-2 transition-all text-left font-bold ${
                  religion === rel ? 'border-primary bg-primary/5 text-primary' : 'border-gray-100 hover:border-primary/50 text-gray-400'
                }`}
              >
                {rel}
              </button>
            ))}
          </div>
        </div>

        {/* Culture Selection */}
        <div className="space-y-6">
          <h3 className="text-xl font-bold text-primary border-b border-primary/20 pb-2">Culture</h3>
          <div className="grid grid-cols-2 gap-4">
            {CULTURES.map((cult) => (
              <button 
                key={cult}
                onClick={() => setCulture(cult)}
                className={`p-4 rounded-2xl border-2 transition-all text-left font-bold ${
                  culture === cult ? 'border-primary bg-primary/5 text-primary' : 'border-gray-100 hover:border-primary/50 text-gray-400'
                }`}
              >
                {cult}
              </button>
            ))}
          </div>
        </div>
      </div>

      <div className="flex justify-between items-center max-w-sm mx-auto">
        <Button variant="ghost" onClick={() => dispatch(prevStep())}>Back</Button>
        <Button 
          disabled={!religion || !culture}
          onClick={handleContinue}
          className="px-12 py-4"
        >
          Generate Functions
        </Button>
      </div>
    </div>
  );
}
