'use client';

import React from 'react';
import Navbar from '@/components/layout/Navbar';
import { useSelector } from 'react-redux';
import { motion } from 'framer-motion';
import { Calendar, MapPin, Users, MessageSquare, CreditCard, Compass } from 'lucide-react';

export default function UserDashboard() {
  const { user } = useSelector((state) => state.auth);
  const { weddingData } = useSelector((state) => state.wedding);

  const stats = [
    { title: 'Status', value: 'Planning', icon: Calendar, color: 'text-blue-500' },
    { title: 'Guests', value: weddingData.guestCount || 0, icon: Users, color: 'text-purple-500' },
    { title: 'Vendors', value: weddingData.vendors?.length || 0, icon: MessageSquare, color: 'text-gold' },
    { title: 'Budget', value: '$24k spent', icon: CreditCard, color: 'text-green-500' },
  ];

  return (
    <div className="min-h-screen bg-muted/20">
      <Navbar />
      
      <main className="max-w-7xl mx-auto px-4 py-32">
        <div className="flex justify-between items-start mb-12">
          <div>
            <h1 className="text-4xl font-bold mb-2">Hello, {user?.name || 'Dreamer'}</h1>
            <p className="text-gray-500 font-medium italic">Your destination wedding in {weddingData.destination?.title || 'a mystery location'} is taking shape.</p>
          </div>
          <button className="bg-primary text-white px-6 py-3 rounded-full font-bold shadow-lg hover:shadow-gold/20 transition-all">
            Manage All Detail
          </button>
        </div>

        {/* Stats Grid */}
        <div className="grid grid-cols-1 md:grid-cols-4 gap-6 mb-12">
          {stats.map((stat, idx) => (
            <div key={idx} className="bg-white p-6 rounded-3xl shadow-sm border border-gray-100 flex items-center space-x-4">
              <div className={`p-3 rounded-2xl bg-gray-50 ${stat.color}`}>
                <stat.icon size={24} />
              </div>
              <div>
                <p className="text-xs font-black text-gray-400 uppercase tracking-widest">{stat.title}</p>
                <p className="text-xl font-bold">{stat.value}</p>
              </div>
            </div>
          ))}
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          {/* Main Dashboard Section */}
          <div className="lg:col-span-2 space-y-8">
            <div className="bg-white rounded-[2.5rem] p-8 shadow-sm border border-gray-100">
              <h3 className="text-xl font-bold mb-6 flex justify-between items-center">
                <span>Active Vendor Conversations</span>
                <span className="text-xs bg-gold/10 text-gold px-3 py-1 rounded-full uppercase tracking-widest">3 New Replies</span>
              </h3>
              <div className="space-y-4">
                {[1, 2, 3].map((i) => (
                  <div key={i} className="flex items-center justify-between p-4 bg-gray-50 rounded-2xl border border-gray-100 hover:border-primary/30 transition-all cursor-pointer">
                    <div className="flex items-center space-x-4">
                      <div className="w-12 h-12 bg-gray-200 rounded-full" />
                      <div>
                        <p className="font-bold">Elite Catering Co.</p>
                        <p className="text-xs text-gray-500 italic">"We've reviewed your Hindu cultural requirements..."</p>
                      </div>
                    </div>
                    <span className="text-xs font-bold text-gray-400">2h ago</span>
                  </div>
                ))}
              </div>
            </div>

            <div className="bg-white rounded-[2.5rem] p-8 shadow-sm border border-gray-100">
              <h3 className="text-xl font-bold mb-6 flex items-center">
                <Compass className="mr-2 text-primary" size={24} />
                Site Exploration Planning
              </h3>
              <div className="p-8 border-2 border-dashed border-gray-200 rounded-3xl text-center">
                <p className="text-gray-400 font-medium mb-4">You haven't planned your site visit yet.</p>
                <button className="text-primary font-bold hover:underline">Explore Guides in {weddingData.destination?.title || 'Bali'}</button>
              </div>
            </div>
          </div>

          {/* Sidebar Section */}
          <div className="space-y-8">
            <div className="bg-premium rounded-[2.5rem] p-8 text-white shadow-xl">
              <h3 className="text-xl font-bold mb-4">Guest List Tracker</h3>
              <div className="space-y-6">
                <div>
                  <div className="flex justify-between text-sm mb-2 font-bold">
                    <span>Confirmed</span>
                    <span>120 / {weddingData.guestCount || 200}</span>
                  </div>
                  <div className="w-full bg-white/20 h-2 rounded-full overflow-hidden">
                    <div className="bg-white h-full" style={{ width: '60%' }} />
                  </div>
                </div>
                <button className="w-full py-3 bg-white text-primary rounded-full font-bold text-sm shadow-lg">
                  Send invitations
                </button>
              </div>
            </div>
          </div>
        </div>
      </main>
    </div>
  );
}
