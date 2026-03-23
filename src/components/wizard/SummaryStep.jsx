'use client';

import React from 'react';
import { useDispatch, useSelector } from 'react-redux';
import { prevStep } from '@/store/slices/weddingSlice';
import Button from '@/components/ui/Button';
import { CheckCircle, MapPin, Calendar, Users, Palette, ShieldCheck } from 'lucide-react';

export default function SummaryStep() {
  const { weddingData, estimatedCost } = useSelector((state) => state.wedding);
  const dispatch = useDispatch();

  return (
    <div className="max-w-5xl mx-auto py-12 px-4">
      <div className="text-center mb-12">
        <div className="inline-block p-4 bg-green-100 rounded-full mb-6">
          <CheckCircle size={48} className="text-green-600" />
        </div>
        <h2 className="text-4xl font-bold mb-4">Your Wedding Plan is Ready!</h2>
        <p className="text-gray-600 text-lg">Review your selection and send requests to your dream team.</p>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8 mb-12">
        {/* Plan Details */}
        <div className="lg:col-span-2 space-y-6">
          <div className="bg-white rounded-3xl p-8 shadow-sm border border-gray-100">
            <h3 className="text-xl font-bold mb-6 flex items-center">
              <ShieldCheck className="mr-2 text-primary" size={24} />
              Wedding Overview
            </h3>
            
            <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
              <div className="flex items-start space-x-4">
                <MapPin className="text-gray-400 mt-1" size={20} />
                <div>
                  <p className="text-xs font-black text-gray-400 uppercase tracking-widest mb-1">Destination</p>
                  <p className="font-bold text-gray-800">{weddingData.destination?.title}</p>
                </div>
              </div>

              <div className="flex items-start space-x-4">
                <Calendar className="text-gray-400 mt-1" size={20} />
                <div>
                  <p className="text-xs font-black text-gray-400 uppercase tracking-widest mb-1">Dates</p>
                  <p className="font-bold text-gray-800">{weddingData.dates?.wedding}</p>
                </div>
              </div>

              <div className="flex items-start space-x-4">
                <Users className="text-gray-400 mt-1" size={20} />
                <div>
                  <p className="text-xs font-black text-gray-400 uppercase tracking-widest mb-1">Guest Count</p>
                  <p className="font-bold text-gray-800">{weddingData.guestCount} People</p>
                </div>
              </div>

              <div className="flex items-start space-x-4">
                <Palette className="text-gray-400 mt-1" size={20} />
                <div>
                  <p className="text-xs font-black text-gray-400 uppercase tracking-widest mb-1">Theme</p>
                  <p className="font-bold text-gray-800">{weddingData.theme?.title}</p>
                </div>
              </div>
            </div>
          </div>

          <div className="bg-white rounded-3xl p-8 shadow-sm border border-gray-100">
            <h3 className="text-xl font-bold mb-6">Functions & Traditions</h3>
            <div className="flex flex-wrap gap-3">
              {weddingData.functions.map((fn, idx) => (
                <span key={idx} className="bg-muted px-4 py-2 rounded-full text-sm font-bold text-gray-600 border border-gray-200">
                  {fn}
                </span>
              ))}
            </div>
          </div>
        </div>

        {/* Cost Final Breakdown */}
        <div className="bg-primary/5 rounded-3xl p-8 border-2 border-primary/20 flex flex-col justify-between">
          <div>
            <h3 className="text-xl font-bold mb-8">Investment Summary</h3>
            <div className="space-y-4 mb-12">
              <div className="flex justify-between items-center text-sm font-medium">
                <span className="text-gray-500">Destination Fee</span>
                <span className="text-gray-900">$5,000</span>
              </div>
              <div className="flex justify-between items-center text-sm font-medium">
                <span className="text-gray-500">Guest Accommodations</span>
                <span className="text-gray-900">${(weddingData.guestCount * 200).toLocaleString()}</span>
              </div>
              <div className="flex justify-between items-center text-sm font-medium">
                <span className="text-gray-500">Vendors Total</span>
                <span className="text-gray-900">${weddingData.vendors.reduce((acc, v) => acc + parseInt(v.price.replace(/\D/g,'')), 0).toLocaleString()}</span>
              </div>
              <div className="pt-4 border-t border-primary/10 flex justify-between items-center text-2xl font-black">
                <span className="text-primary">Total Est.</span>
                <span className="text-gray-900">${estimatedCost.toLocaleString()}</span>
              </div>
            </div>
          </div>

          <div className="space-y-4">
            <Button className="w-full py-4 text-lg">Send Requests to Vendors</Button>
            <Button variant="ghost" className="w-full" onClick={() => dispatch(prevStep())}>Back to Planning</Button>
          </div>
        </div>
      </div>
    </div>
  );
}
