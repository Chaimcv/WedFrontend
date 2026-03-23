'use client';

import React, { useState } from 'react';
import Navbar from '@/components/layout/Navbar';
import Button from '@/components/ui/Button';
import { Compass, Map, UserCheck, Car, Users } from 'lucide-react';

export default function ExplorationPage() {
  const [guideType, setGuideType] = useState('with-guide');

  return (
    <main className="min-h-screen bg-muted/30 pb-20">
      <Navbar />
      
      <div className="max-w-4xl mx-auto px-4 py-32">
        <div className="text-center mb-16">
          <div className="inline-flex p-4 bg-primary/10 rounded-full mb-6">
            <Compass size={48} className="text-primary" />
          </div>
          <h1 className="text-5xl font-bold mb-4">Plan Your Site Visit</h1>
          <p className="text-gray-600 text-lg">Explore your dream destination before the big day with our local experts.</p>
        </div>

        <div className="bg-white rounded-[2.5rem] p-10 shadow-xl border border-gray-100 space-y-12">
          {/* Exploration Mode */}
          <div className="space-y-6">
            <h3 className="text-xl font-bold flex items-center">
              <Map className="mr-2 text-primary" size={24} />
              Choose Your Adventure
            </h3>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
              {[
                { id: 'no-guide', title: 'Self-Guided', icon: Map, desc: 'Explore at your own pace.' },
                { id: 'with-guide', title: 'With Guide', icon: UserCheck, desc: 'Learn from a local expert.' },
                { id: 'guide-vehicle', title: 'Guide + Vehicle', icon: Car, desc: 'Luxury comfort for the family.' },
              ].map((opt) => (
                <button 
                  key={opt.id}
                  onClick={() => setGuideType(opt.id)}
                  className={`p-6 rounded-3xl border-2 transition-all text-left ${
                    guideType === opt.id ? 'border-primary bg-primary/5' : 'border-gray-50 hover:border-primary/30'
                  }`}
                >
                  <opt.icon className={guideType === opt.id ? 'text-primary' : 'text-gray-400'} size={24} />
                  <p className="font-bold mt-4">{opt.title}</p>
                  <p className="text-xs text-gray-500 mt-1">{opt.desc}</p>
                </button>
              ))}
            </div>
          </div>

          {/* Group Size */}
          <div className="space-y-6">
            <h3 className="text-xl font-bold flex items-center">
              <Users className="mr-2 text-primary" size={24} />
              Who is joining?
            </h3>
            <div className="flex flex-wrap gap-4">
              {['Just the Couple', 'Immediate Family', 'All Wedding Guests'].map((group) => (
                <button key={group} className="px-6 py-3 rounded-full border border-gray-200 font-bold text-gray-600 hover:border-primary hover:text-primary transition-all">
                  {group}
                </button>
              ))}
            </div>
          </div>

          <div className="pt-8 border-t border-gray-100 flex justify-between items-center">
            <div>
              <p className="text-xs font-black text-gray-400 uppercase tracking-widest">Estimated Cost</p>
              <p className="text-3xl font-black text-gray-900">$450</p>
            </div>
            <Button className="px-12 py-4">Confirm Exploration</Button>
          </div>
        </div>
      </div>
    </main>
  );
}
