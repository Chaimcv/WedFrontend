'use client';

import React, { useState } from 'react';
import Link from 'next/link';
import Button from '@/components/ui/Button';
import { Mail, Lock, User, Heart } from 'lucide-react';

export default function RegisterPage() {
  const [role, setRole] = useState('user');

  return (
    <div className="min-h-screen flex items-center justify-center bg-muted/30 px-4 py-20">
      <div className="max-w-xl w-full bg-white rounded-[2.5rem] shadow-2xl overflow-hidden border border-gray-100">
        <div className="bg-primary/10 p-10 text-center">
          <h2 className="text-3xl font-bold text-gray-900">Join the Circle of Love</h2>
          <p className="text-gray-500 mt-2 italic font-serif">Create your account to start your destination journey.</p>
        </div>
        
        <form className="p-10 space-y-6">
          <div className="flex bg-gray-50 p-2 rounded-2xl mb-8">
            <button 
              type="button"
              onClick={() => setRole('user')}
              className={`flex-1 py-3 px-6 rounded-xl font-bold text-sm transition-all ${role === 'user' ? 'bg-primary text-white shadow-md' : 'text-gray-400'}`}
            >
              Wedding Planner
            </button>
            <button 
              type="button"
              onClick={() => setRole('vendor')}
              className={`flex-1 py-3 px-6 rounded-xl font-bold text-sm transition-all ${role === 'vendor' ? 'bg-primary text-white shadow-md' : 'text-gray-400'}`}
            >
              Wedding Vendor
            </button>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <div className="space-y-2">
              <label className="text-xs font-black text-gray-400 uppercase tracking-widest px-1">Full Name</label>
              <div className="relative">
                <User className="absolute left-4 top-1/2 -translate-y-1/2 text-gray-300" size={20} />
                <input type="text" className="w-full pl-12 pr-4 py-4 bg-gray-50 rounded-2xl border-none focus:ring-2 focus:ring-primary outline-none" placeholder="John Doe" />
              </div>
            </div>
            <div className="space-y-2">
              <label className="text-xs font-black text-gray-400 uppercase tracking-widest px-1">Email Address</label>
              <div className="relative">
                <Mail className="absolute left-4 top-1/2 -translate-y-1/2 text-gray-300" size={20} />
                <input type="email" className="w-full pl-12 pr-4 py-4 bg-gray-50 rounded-2xl border-none focus:ring-2 focus:ring-primary outline-none" placeholder="you@example.com" />
              </div>
            </div>
          </div>

          <div className="space-y-2">
            <label className="text-xs font-black text-gray-400 uppercase tracking-widest px-1">Password</label>
            <div className="relative">
              <Lock className="absolute left-4 top-1/2 -translate-y-1/2 text-gray-300" size={20} />
              <input type="password" title="password" className="w-full pl-12 pr-4 py-4 bg-gray-50 rounded-2xl border-none focus:ring-2 focus:ring-primary outline-none" placeholder="••••••••" />
            </div>
          </div>

          <Button type="button" className="w-full py-4 text-lg">Create Account</Button>
          
          <p className="text-center text-gray-500 text-sm font-medium">
            Already have an account? <Link href="/login" className="text-primary font-bold hover:underline">Login</Link>
          </p>
        </form>
      </div>
    </div>
  );
}
