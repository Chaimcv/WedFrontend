'use client';

import React from 'react';
import { useSelector } from 'react-redux';
import DestinationStep from './DestinationStep';
import DatesStep from './DatesStep';
import GuestStep from './GuestStep';
import CultureStep from './CultureStep';
import ThemeStep from './ThemeStep';
import VendorStep from './VendorStep';
import SummaryStep from './SummaryStep';
import CostSummary from './CostSummary';
import { motion, AnimatePresence } from 'framer-motion';

const STEPS = [
  { id: 1, title: 'Destination', component: DestinationStep },
  { id: 2, title: 'Dates', component: DatesStep },
  { id: 3, title: 'Guests', component: GuestStep },
  { id: 4, title: 'Culture', component: CultureStep },
  { id: 5, title: 'AI Theme', component: ThemeStep },
  { id: 6, title: 'Vendors', component: VendorStep },
  { id: 7, title: 'Summary', component: SummaryStep },
];

export default function PlanningWizard() {
  const currentStep = useSelector((state) => state.wedding.currentStep);
  const CurrentStepComponent = STEPS.find(s => s.id === currentStep)?.component || DestinationStep;

  return (
    <div className="min-h-screen bg-muted/30 pt-32 pb-20">
      {/* Progress Bar */}
      <div className="max-w-4xl mx-auto px-4 mb-12">
        <div className="flex justify-between items-center relative">
          <div className="absolute top-1/2 left-0 right-0 h-0.5 bg-gray-200 -z-10 transform -translate-y-1/2" />
          {STEPS.map((step) => (
            <div key={step.id} className="flex flex-col items-center">
              <div 
                className={`w-10 h-10 rounded-full flex items-center justify-center font-bold transition-all ${
                  currentStep >= step.id ? 'bg-primary text-white scale-110 shadow-lg' : 'bg-white text-gray-400 border-2 border-gray-200'
                }`}
              >
                {step.id}
              </div>
              <span className={`mt-2 text-sm font-medium ${currentStep >= step.id ? 'text-primary' : 'text-gray-400'}`}>
                {step.title}
              </span>
            </div>
          ))}
        </div>
      </div>

      {/* Step Content */}
      <div className="relative">
        <AnimatePresence mode="wait">
          <motion.div
            key={currentStep}
            initial={{ opacity: 0, x: 20 }}
            animate={{ opacity: 1, x: 0 }}
            exit={{ opacity: 0, x: -20 }}
            transition={{ duration: 0.3 }}
          >
            <CurrentStepComponent />
          </motion.div>
        </AnimatePresence>
      </div>

      {/* Floating Cost Summary */}
      <CostSummary />
    </div>
  );
}
