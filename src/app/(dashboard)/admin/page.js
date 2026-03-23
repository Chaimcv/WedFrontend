'use client';

import React from 'react';
import Navbar from '@/components/layout/Navbar';
import { ShieldCheck, Users, Briefcase, CreditCard, Activity } from 'lucide-react';

export default function AdminDashboard() {
  const stats = [
    { title: 'Total Users', value: '1,280', icon: Users, color: 'text-blue-500' },
    { title: 'Total Vendors', value: '450', icon: Briefcase, color: 'text-purple-500' },
    { title: 'Escrow Funds', value: '$124,500', icon: CreditCard, color: 'text-green-500' },
    { title: 'Weddings', value: '85', icon: ShieldCheck, color: 'text-red-500' },
  ];

  return (
    <div className="min-h-screen bg-muted/20">
      <Navbar />
      
      <main className="max-w-7xl mx-auto px-4 py-32">
        <div className="flex justify-between items-center mb-12">
          <div>
            <h1 className="text-4xl font-bold">Admin Control Panel</h1>
            <p className="text-gray-500 italic">Platform-wide monitoring and controls.</p>
          </div>
          <div className="flex items-center space-x-2 bg-white px-4 py-2 rounded-full border border-gray-200 shadow-sm">
            <Activity className="text-green-500" size={18} />
            <span className="text-sm font-bold text-gray-700">System Live</span>
          </div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-4 gap-6 mb-12">
          {stats.map((stat, idx) => (
            <div key={idx} className="bg-white p-6 rounded-3xl border border-gray-100 shadow-sm flex items-center space-x-4">
              <div className={`p-4 rounded-2xl bg-gray-50 ${stat.color}`}>
                <stat.icon size={24} />
              </div>
              <div>
                <p className="text-xs font-black text-gray-400 uppercase tracking-widest">{stat.title}</p>
                <p className="text-2xl font-bold">{stat.value}</p>
              </div>
            </div>
          ))}
        </div>

        <div className="bg-white rounded-[2.5rem] p-10 border border-gray-100 shadow-sm">
          <div className="flex justify-between items-center mb-8">
            <h3 className="text-2xl font-bold">Pending Vendor Approvals</h3>
            <button className="text-primary font-bold hover:underline">View all</button>
          </div>
          
          <table className="w-full text-left">
            <thead>
              <tr className="text-xs font-black text-gray-400 uppercase tracking-widest border-b border-gray-100 pb-4">
                <th className="pb-4">Vendor Name</th>
                <th className="pb-4">Category</th>
                <th className="pb-4">Destination</th>
                <th className="pb-4 text-right">Actions</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-gray-50">
              {[1, 2, 3].map((i) => (
                <tr key={i}>
                  <td className="py-6 font-bold">Grand Hotel Santorini</td>
                  <td className="py-6 text-gray-500">Accommodation</td>
                  <td className="py-6 text-gray-500">Greece</td>
                  <td className="py-6 text-right space-x-2">
                    <button className="bg-green-500 text-white px-4 py-1.5 rounded-full text-xs font-bold hover:shadow-lg transition-all">Approve</button>
                    <button className="bg-gray-100 text-gray-500 px-4 py-1.5 rounded-full text-xs font-bold hover:bg-red-50 transition-all">Reject</button>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </main>
    </div>
  );
}
