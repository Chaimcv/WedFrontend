'use client';

import React from 'react';
import { motion } from 'framer-motion';
import { MapPin, Star } from 'lucide-react';

export default function Card({ 
  title, 
  subtitle, 
  image, 
  rating, 
  price, 
  badge,
  onClick 
}) {
  return (
    <motion.div 
      whileHover={{ y: -5 }}
      onClick={onClick}
      className="group cursor-pointer bg-white rounded-3xl overflow-hidden shadow-sm hover:shadow-xl transition-all border border-gray-100"
    >
      <div className="relative h-64 overflow-hidden">
        <img 
          src={image || 'https://images.unsplash.com/photo-1519741497674-611481863552'} 
          alt={title}
          className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-110"
        />
        {badge && (
          <div className="absolute top-4 left-4 bg-white/90 backdrop-blur-sm px-3 py-1 rounded-full text-xs font-bold text-primary shadow-sm">
            {badge}
          </div>
        )}
        {rating && (
          <div className="absolute top-4 right-4 bg-black/50 backdrop-blur-sm px-2 py-1 rounded-lg text-xs font-bold text-white flex items-center">
            <Star size={12} className="text-yellow-400 mr-1 fill-yellow-400" />
            {rating}
          </div>
        )}
      </div>
      
      <div className="p-6">
        <div className="flex justify-between items-start mb-2">
          <h3 className="text-xl font-bold text-gray-900 group-hover:text-primary transition-colors">{title}</h3>
          {price && <span className="text-lg font-bold text-primary">{price}</span>}
        </div>
        <div className="flex items-center text-gray-500 text-sm">
          <MapPin size={14} className="mr-1" />
          {subtitle}
        </div>
      </div>
    </motion.div>
  );
}
