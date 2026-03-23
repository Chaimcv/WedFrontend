'use client';

import React from 'react';
import Navbar from '@/components/layout/Navbar';
import { LayoutDashboard, Calendar, DollarSign, MessageSquare, Settings } from 'lucide-react';

export default function VendorDashboard() {
  return (
    <div className="min-h-screen bg-muted/20">
      <Navbar />
      
      <div className="max-w-7xl mx-auto px-4 py-32 flex flex-col md:flex-row gap-8">
        {/* Sidebar */}
        <aside className="w-full md:w-64 space-y-2">
          <button className="w-full flex items-center space-x-3 p-4 bg-primary text-white rounded-2xl font-bold transition-all shadow-lg hover:shadow-gold/20">
            <LayoutDashboard size={20} />
            <span>Dashboard</span>
          </button>
          <button className="w-full flex items-center space-x-3 p-4 text-gray-500 hover:bg-white rounded-2xl font-bold transition-all">
            <Calendar size={20} />
            <span>Bookings</span>
          </button>
          <button className="w-full flex items-center space-x-3 p-4 text-gray-500 hover:bg-white rounded-2xl font-bold transition-all">
            <MessageSquare size={20} />
            <span>Messages</span>
          </button>
          <button className="w-full flex items-center space-x-3 p-4 text-gray-500 hover:bg-white rounded-2xl font-bold transition-all">
            <DollarSign size={20} />
            <span>Earnings</span>
          </button>
          <button className="w-full flex items-center space-x-3 p-4 text-gray-500 hover:bg-white rounded-2xl font-bold transition-all">
            <Settings size={20} />
            <span>Settings</span>
          </button>
        </aside>

        {/* Main Content */}
        <main className="flex-1 space-y-8">
          <div className="bg-white p-8 rounded-[2.5rem] shadow-sm border border-gray-100 flex justify-between items-center">
            <div>
              <h1 className="text-3xl font-bold">Vendor Portal</h1>
              <p className="text-gray-500">Manage your bookings and requests.</p>
            </div>
            <div className="text-right">
              <p className="text-xs font-black text-gray-400 uppercase tracking-widest">Profile Status</p>
              <span className="bg-green-100 text-green-600 px-3 py-1 rounded-full text-xs font-bold uppercase">Verified</span>
            </div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            <div className="bg-white p-8 rounded-[2.5rem] shadow-sm border border-gray-100">
              <h3 className="text-xl font-bold mb-6">New Booking Requests</h3>
              <div className="p-8 border-2 border-dashed border-gray-200 rounded-3xl text-center">
                <p className="text-gray-400 font-medium">No active requests found.</p>
              </div>
            </div>
            <div className="bg-white p-8 rounded-[2.5rem] shadow-sm border border-gray-100">
              <h3 className="text-xl font-bold mb-6">Earnings Overview</h3>
              <div className="h-40 flex items-end space-x-2">
                {[40, 70, 45, 90, 65, 80, 50].map((h, i) => (
                  <div key={i} className="flex-1 bg-primary/20 rounded-t-lg hover:bg-primary transition-all cursor-pointer" style={{ height: `${h}%` }} />
                ))}
              </div>
              <div className="mt-4 flex justify-between text-xs font-bold text-gray-400 uppercase">
                <span>Mon</span><span>Tue</span><span>Wed</span><span>Thu</span><span>Fri</span><span>Sat</span><span>Sun</span>
              </div>
            </div>
          </div>
        </main>
      </div>
    </div>
  );
}
