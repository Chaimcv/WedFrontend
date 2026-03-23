'use client';

import React from 'react';
import { clsx } from 'clsx';
import { twMerge } from 'tailwind-merge';

export default function Button({ 
  children, 
  variant = 'primary', 
  className, 
  ...props 
}) {
  const variants = {
    primary: 'bg-gold-btn text-white hover:shadow-gold/20',
    secondary: 'bg-white border-2 border-primary text-primary hover:bg-primary/5',
    outline: 'border border-gray-300 text-gray-700 hover:bg-gray-50',
    ghost: 'text-gray-600 hover:bg-gray-100',
    premium: 'bg-premium text-white hover:shadow-purple/20',
  };

  return (
    <button
      className={twMerge(
        'px-6 py-2.5 rounded-full font-semibold transition-all transform active:scale-95 disabled:opacity-50 disabled:pointer-events-none shadow-md',
        variants[variant],
        className
      )}
      {...props}
    >
      {children}
    </button>
  );
}
