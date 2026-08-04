'use client';

import { motion } from 'framer-motion';

export default function Hero() {
  return (
    <section className="relative min-h-screen flex items-center justify-center bg-gradient-to-br from-slate-50 to-slate-100 pt-20">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-20 text-center">
        <motion.h1
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          className="text-5xl sm:text-6xl lg:text-7xl font-bold text-gray-900 mb-8 leading-tight"
        >
          Own Luxury 4BHK Villas<br />
          <span className="text-gray-700">In The Heart Of Kasauli</span>
        </motion.h1>
        
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.2 }}
          className="space-y-6"
        >
          <h2 className="text-2xl sm:text-3xl font-semibold text-gray-800">
            Exclusive Luxury Villas<br />In the Heart of Kasauli
          </h2>
          
          <p className="max-w-3xl mx-auto text-lg text-gray-600 leading-relaxed">
            High in the Himachal hills, where pine forests meet the sky, The Woods Kasauli
            stands as a testament to refined living. Ten villas. Nothing more. Each one
            designed for those who understand that true luxury isn't about excess, it's about
            space, silence, and the legacy you leave behind.
          </p>
        </motion.div>
      </div>
    </section>
  );
}
