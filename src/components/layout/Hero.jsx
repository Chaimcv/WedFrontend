'use client';

import React, { useState } from 'react';
import { Search, MapPin, Calendar, Users } from 'lucide-react';
import { motion } from 'framer-motion';

export default function Hero() {
  const [searchQuery, setSearchQuery] = useState('');

  return (
    <section className="relative h-[90vh] flex items-center justify-center overflow-hidden pt-20">
      {/* Background with overlay */}
      <div className="absolute inset-0 z-0">
        <div 
          className="absolute inset-0 bg-cover bg-center transition-transform duration-[10s] hover:scale-110"
          style={{ backgroundImage: "url('https://images.unsplash.com/photo-1519741497674-611481863552?ixlib=rb-4.0.3&auto=format&fit=crop&w=2000&q=80')" }}
        />
        <div className="absolute inset-0 bg-black/30" />
      </div>

      <div className="relative z-10 max-w-5xl mx-auto px-4 text-center text-white">
        <motion.h1 
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          className="text-5xl md:text-7xl font-bold mb-6"
        >
          Your Dream Wedding, <span className="text-gold italic font-serif">Perfected by AI</span>
        </motion.h1>
        
        <motion.p 
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.2 }}
          className="text-xl md:text-2xl mb-12 opacity-90 max-w-3xl mx-auto"
        >
          Discover curated destinations, generate bespoke themes, and manage every detail with our intelligent planning platform.
        </motion.p>

        {/* AI Search Bar */}
        <motion.div 
          initial={{ opacity: 0, scale: 0.95 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.5, delay: 0.4 }}
          className="bg-white/10 backdrop-blur-xl p-2 rounded-2xl md:rounded-full border border-white/20 shadow-2xl flex flex-col md:flex-row items-stretch md:items-center space-y-2 md:space-y-0 md:space-x-2"
        >
          <div className="flex-1 flex items-center px-6 py-3">
            <Search className="text-gold mr-3" size={20} />
            <input 
              type="text" 
              placeholder="Where is your dream destination?"
              className="bg-transparent border-none outline-none text-white placeholder-white/70 w-full text-lg"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
            />
          </div>
          
          <div className="hidden md:block w-px h-8 bg-white/20" />
          
          <div className="flex items-center px-6 py-3">
            <Calendar className="text-gold mr-3" size={20} />
            <span className="text-white/70">When?</span>
          </div>
          
          <div className="hidden md:block w-px h-8 bg-white/20" />
          
          <div className="flex items-center px-6 py-3">
            <Users className="text-gold mr-3" size={20} />
            <span className="text-white/70">Guests</span>
          </div>

          <button className="bg-gold-btn px-10 py-4 rounded-full font-bold text-white shadow-lg hover:shadow-gold/20 transition-all transform hover:scale-105">
            Search
          </button>
        </motion.div>
      </div>
    </section>
  );
}
