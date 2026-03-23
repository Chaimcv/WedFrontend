'use client';

import React from 'react';
import Link from 'next/link';

export default function Footer() {
  return (
    <footer className="bg-white border-t border-gray-100 py-20">
      <div className="max-w-7xl mx-auto px-4">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-12">
          {/* Brand */}
          <div className="col-span-1 md:col-span-1">
            <Link href="/" className="text-2xl font-bold text-gold mb-6 block">
              WedPlan AI
            </Link>
            <p className="text-gray-500 text-sm leading-relaxed italic font-serif">
              Crafting unforgettable weddings with the power of intelligence and the warmth of tradition.
            </p>
          </div>

          {/* Quick Links */}
          <div className="space-y-4">
            <h4 className="text-xs font-black text-gray-400 uppercase tracking-widest">Explore</h4>
            <ul className="space-y-2 text-sm font-bold text-gray-700">
              <li><Link href="/destinations" className="hover:text-primary transition-colors">Destinations</Link></li>
              <li><Link href="/vendors" className="hover:text-primary transition-colors">Vendor Marketplace</Link></li>
              <li><Link href="/themes" className="hover:text-primary transition-colors">AI Theme Generator</Link></li>
            </ul>
          </div>

          {/* Company */}
          <div className="space-y-4">
            <h4 className="text-xs font-black text-gray-400 uppercase tracking-widest">Company</h4>
            <ul className="space-y-2 text-sm font-bold text-gray-700">
              <li><Link href="#" className="hover:text-primary transition-colors">About Us</Link></li>
              <li><Link href="#" className="hover:text-primary transition-colors">Contact Support</Link></li>
              <li><Link href="#" className="hover:text-primary transition-colors">Privacy Policy</Link></li>
            </ul>
          </div>

          {/* Contact */}
          <div className="space-y-4 text-sm font-bold text-gray-700">
            <h4 className="text-xs font-black text-gray-400 uppercase tracking-widest">Connect</h4>
            <p>hello@wedplan.ai</p>
            <p>+1 (800) WED-PLAN</p>
          </div>
        </div>

        <div className="mt-20 pt-8 border-t border-gray-50 text-center">
          <p className="text-xs text-gray-400 font-bold uppercase tracking-widest">
            © 2026 WedPlan AI. All rights reserved. Premium Wedding Planning.
          </p>
        </div>
      </div>
    </footer>
  );
}
