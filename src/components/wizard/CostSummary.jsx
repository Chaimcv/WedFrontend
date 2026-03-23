'use client';

import React from 'react';
import { useSelector } from 'react-redux';
import { motion } from 'framer-motion';
import { DollarSign, ChevronRight } from 'lucide-react';

export default function CostSummary() {
  const estimatedCost = useSelector((state) => state.wedding.estimatedCost);
  const { guestCount, destination } = useSelector((state) => state.wedding.weddingData);

  if (!destination) return null;

  return (
    <motion.div 
      initial={{ y: 100, opacity: 0 }}
      animate={{ y: 0, opacity: 1 }}
      className="fixed bottom-8 left-1/2 -translate-x-1/2 z-40"
    >
      <div className="glass-morphism rounded-full px-8 py-4 shadow-2xl border border-white/50 flex items-center space-x-8">
        <div className="flex items-center">
          <div className="bg-primary/20 p-2 rounded-full mr-4">
            <DollarSign size={20} className="text-primary font-bold" />
          </div>
          <div>
            <p className="text-[10px] text-gray-500 uppercase font-black tracking-widest leading-none mb-1">Estimated Cost</p>
            <p className="text-2xl font-black text-gray-900 leading-none">${estimatedCost.toLocaleString()}</p>
          </div>
        </div>

        <div className="h-8 w-px bg-gray-200" />

        <div className="flex items-center space-x-6">
          <div className="text-right">
            <p className="text-[10px] text-gray-500 uppercase font-black tracking-widest leading-none mb-1">Details</p>
            <p className="text-sm font-bold text-gray-700">{guestCount} Guests • {destination.title}</p>
          </div>
          <button className="bg-primary p-3 rounded-full text-white hover:scale-110 transition-transform">
            <ChevronRight size={20} />
          </button>
        </div>
      </div>
    </motion.div>
  );
}
