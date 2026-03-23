'use client';

import React, { useState } from 'react';
import { useDispatch, useSelector } from 'react-redux';
import { setTheme, nextStep, prevStep } from '@/store/slices/weddingSlice';
import Button from '@/components/ui/Button';
import { Sparkles, Palette } from 'lucide-react';

const THEMES = [
  { id: 1, title: 'Royal Gold & Velvet', desc: 'Majestic themes with rich textures and golden accents.', colors: ['#D4AF37', '#800000', '#FFFFFF'], image: 'https://images.unsplash.com/photo-1519225495810-758951205080' },
  { id: 2, title: 'Enchanted Forest', desc: 'Ethereal greens, soft moss, and hanging fairy lights.', colors: ['#2D5A27', '#E8F5E9', '#A5D6A7'], image: 'https://images.unsplash.com/photo-1510076857177-7470076d4098' },
  { id: 3, title: 'Sunset Serenade', desc: 'Warm oranges, soft pinks, and tropical vibes.', colors: ['#FF7F50', '#FFB6C1', '#FFF5EE'], image: 'https://images.unsplash.com/photo-1515934751635-c81c6bc9a2d8' },
];

export default function ThemeStep() {
  const dispatch = useDispatch();
  const savedTheme = useSelector((state) => state.wedding.weddingData.theme);
  const [selectedTheme, setSelectedLocalTheme] = useState(savedTheme);

  const handleContinue = () => {
    dispatch(setTheme(selectedTheme));
    dispatch(nextStep());
  };

  return (
    <div className="max-w-6xl mx-auto py-12 px-4">
      <div className="text-center mb-12">
        <div className="inline-flex items-center space-x-2 bg-purple-100 text-purple-600 px-4 py-2 rounded-full mb-4">
          <Sparkles size={18} />
          <span className="font-bold text-sm uppercase tracking-wider">AI Powered Generation</span>
        </div>
        <h2 className="text-4xl font-bold mb-4">Visualize Your Theme</h2>
        <p className="text-gray-600 text-lg">Our AI has generated these themes specifically for your culture and destination.</p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-8 mb-12">
        {THEMES.map((theme) => (
          <div 
            key={theme.id}
            onClick={() => setSelectedLocalTheme(theme)}
            className={`group cursor-pointer rounded-[2.5rem] overflow-hidden border-4 transition-all ${
              selectedTheme?.id === theme.id ? 'border-primary shadow-2xl scale-105' : 'border-transparent bg-white shadow-lg grayscale-[50%] hover:grayscale-0'
            }`}
          >
            <div className="h-64 overflow-hidden relative">
              <img src={theme.image} alt={theme.title} className="w-full h-full object-cover" />
              <div className="absolute inset-0 bg-gradient-to-t from-black/60 to-transparent" />
            </div>
            <div className="p-8">
              <h3 className="text-2xl font-bold mb-2">{theme.title}</h3>
              <p className="text-gray-500 mb-6 text-sm">{theme.desc}</p>
              
              <div className="flex items-center space-x-2">
                <Palette size={16} className="text-gray-400" />
                <div className="flex space-x-2">
                  {theme.colors.map(c => (
                    <div key={c} className="w-6 h-6 rounded-full border border-gray-100" style={{ backgroundColor: c }} />
                  ))}
                </div>
              </div>
            </div>
          </div>
        ))}
      </div>

      <div className="flex justify-between items-center max-w-sm mx-auto">
        <Button variant="ghost" onClick={() => dispatch(prevStep())}>Back</Button>
        <Button 
          disabled={!selectedTheme}
          onClick={handleContinue}
          className="px-12 py-4"
        >
          Select Theme
        </Button>
      </div>
    </div>
  );
}
