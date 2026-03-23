'use client';

import React from 'react';
import Navbar from '@/components/layout/Navbar';
import Button from '@/components/ui/Button';
import { ShieldCheck, CreditCard, Lock } from 'lucide-react';

export default function PaymentPage() {
  return (
    <main className="min-h-screen bg-muted/30">
      <Navbar />
      
      <div className="max-w-4xl mx-auto px-4 py-32">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12">
          {/* Payment Form */}
          <div className="bg-white p-10 rounded-[2.5rem] shadow-xl border border-gray-100 h-fit">
            <h2 className="text-2xl font-bold mb-8 flex items-center">
              <CreditCard className="mr-2 text-primary" size={24} />
              Secure Checkout
            </h2>
            
            <div className="space-y-6">
              <div className="space-y-2">
                <label className="text-xs font-black text-gray-400 uppercase tracking-widest">Cardholder Name</label>
                <input type="text" className="w-full px-4 py-4 bg-gray-50 rounded-2xl border-none outline-none focus:ring-2 focus:ring-primary" placeholder="Enter name" />
              </div>
              
              <div className="space-y-2">
                <label className="text-xs font-black text-gray-400 uppercase tracking-widest">Card Number</label>
                <div className="relative">
                  <span className="absolute right-4 top-1/2 -translate-y-1/2 text-gray-300">
                    <Lock size={16} />
                  </span>
                  <input type="text" className="w-full px-4 py-4 bg-gray-50 rounded-2xl border-none outline-none focus:ring-2 focus:ring-primary" placeholder="0000 0000 0000 0000" />
                </div>
              </div>

              <div className="grid grid-cols-2 gap-4">
                <div className="space-y-2">
                  <label className="text-xs font-black text-gray-400 uppercase tracking-widest">Expiry</label>
                  <input type="text" className="w-full px-4 py-4 bg-gray-50 rounded-2xl border-none outline-none focus:ring-2 focus:ring-primary" placeholder="MM/YY" />
                </div>
                <div className="space-y-2">
                  <label className="text-xs font-black text-gray-400 uppercase tracking-widest">CVV</label>
                  <input type="text" className="w-full px-4 py-4 bg-gray-50 rounded-2xl border-none outline-none focus:ring-2 focus:ring-primary" placeholder="123" />
                </div>
              </div>

              <Button className="w-full py-4 text-lg mt-4 shadow-2xl">Complete Secure Payment</Button>
              
              <p className="text-[10px] text-gray-400 text-center uppercase tracking-widest font-black">
                Processed via 256-bit encrypted gateway
              </p>
            </div>
          </div>

          {/* Escrow Info */}
          <div className="space-y-8">
            <div className="bg-primary/5 p-10 rounded-[2.5rem] border-2 border-primary/10">
              <div className="bg-primary text-white w-12 h-12 rounded-2xl flex items-center justify-center mb-6 shadow-lg shadow-gold/20">
                <ShieldCheck size={28} />
              </div>
              <h3 className="text-2xl font-bold mb-4">Escrow Protection</h3>
              <p className="text-gray-600 leading-relaxed">
                Your payment is held securely in our **WedPlan Escrow System**. Vendors only receive a token advance immediately. The remaining funds are released only after you review and approve the service completion.
              </p>
            </div>

            <div className="bg-white p-8 rounded-[2.5rem] shadow-sm border border-gray-100">
              <h3 className="text-xl font-bold mb-4 text-gray-900">Payment Breakdown</h3>
              <div className="space-y-3">
                <div className="flex justify-between text-sm">
                  <span className="text-gray-500">Booking Amount (Total)</span>
                  <span className="font-bold">$24,800</span>
                </div>
                <div className="flex justify-between text-sm">
                  <span className="text-gray-500">Advance to Vendors (10%)</span>
                  <span className="font-bold text-gray-400">$2,480</span>
                </div>
                <div className="pt-3 border-t border-gray-50 flex justify-between text-lg">
                  <span className="font-bold">Payable Now</span>
                  <span className="font-black text-primary">$24,800</span>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </main>
  );
}
