'use client';

import { motion, AnimatePresence } from 'framer-motion';
import Image from 'next/image';
import { useState } from 'react';

const floorPlans = [
  { name: 'Site Layout', image: '/images/SitePlans.webp' },
  { name: 'Ground Floor Layout', image: '/images/GroundFloorPlans.webp' },
  { name: 'First Floor Layout', image: '/images/FirstFloorPlans.webp' },
  { name: 'Second Floor Layout', image: '/images/SecondFloorPlans.webp' },
];

export default function Architecture() {
  const [selectedPlan, setSelectedPlan] = useState<number | null>(null);
  const [hoveredIndex, setHoveredIndex] = useState<number | null>(null);

  return (
    <section className="py-20 bg-gradient-to-b from-slate-50 to-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          viewport={{ once: true }}
          className="text-center mb-16"
        >
          <h3 className="text-xl font-semibold text-gray-600 mb-4">TIMELESS ARCHITECTURE</h3>
          <h2 className="text-5xl font-bold text-gray-900">In The Heart Of Kasauli</h2>
        </motion.div>

        {/* Hero Image */}
        <motion.div
          initial={{ opacity: 0, scale: 0.95 }}
          whileInView={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.8 }}
          viewport={{ once: true }}
          className="relative w-full h-[600px] rounded-3xl overflow-hidden mb-20 shadow-2xl"
        >
          <Image
            src="/images/Landscape-Image-Villas-Low-Res.webp"
            alt="Villas Landscape"
            fill
            className="object-cover"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-black/30 to-transparent" />
        </motion.div>

        {/* Floor Plans Section with Dark Green Background */}
        <div className="bg-[#0a4d3c] rounded-3xl p-8 md:p-12 relative overflow-hidden">
          {/* Background Watermark Text */}
          <div className="absolute inset-0 flex items-center justify-center pointer-events-none opacity-[0.06]">
            <h2 className="text-[8rem] md:text-[12rem] lg:text-[15rem] font-black text-white tracking-widest whitespace-nowrap">
              THE FLOOR PLANS
            </h2>
          </div>

          {/* Grid */}
          <div className="grid grid-cols-2 md:grid-cols-4 gap-4 md:gap-6 relative z-10">
            {floorPlans.map((plan, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.6, delay: index * 0.1 }}
                viewport={{ once: true }}
                onMouseEnter={() => setHoveredIndex(index)}
                onMouseLeave={() => setHoveredIndex(null)}
                onClick={() => setSelectedPlan(index)}
                className="relative group cursor-pointer"
              >
                {/* Card Container */}
                <div className="bg-white/5 backdrop-blur-sm rounded-2xl overflow-hidden border border-white/10 hover:border-white/30 transition-all duration-500 aspect-[3/4]">
                  {/* Image */}
                  <div className="relative w-full h-3/4 bg-white/10">
                    <Image
                      src={plan.image}
                      alt={plan.name}
                      fill
                      sizes="(max-width: 768px) 50vw, 25vw"
                      className="object-contain p-4 transition-transform duration-700 group-hover:scale-110"
                    />
                    
                    {/* Hover Overlay */}
                    <motion.div
                      initial={false}
                      animate={{
                        opacity: hoveredIndex === index ? 1 : 0,
                      }}
                      transition={{ duration: 0.3 }}
                      className="absolute inset-0 bg-gradient-to-t from-black/60 to-transparent"
                    />

                    {/* Zoom Icon */}
                    <motion.div
                      initial={{ scale: 0, rotate: -180 }}
                      animate={{
                        scale: hoveredIndex === index ? 1 : 0,
                        rotate: hoveredIndex === index ? 0 : -180,
                      }}
                      transition={{ duration: 0.4 }}
                      className="absolute top-3 right-3 w-10 h-10 bg-white/20 backdrop-blur-sm rounded-full flex items-center justify-center"
                    >
                      <svg
                        className="w-5 h-5 text-white"
                        fill="none"
                        viewBox="0 0 24 24"
                        stroke="currentColor"
                      >
                        <path
                          strokeLinecap="round"
                          strokeLinejoin="round"
                          strokeWidth={2}
                          d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0zM10 7v3m0 0v3m0-3h3m-3 0H7"
                        />
                      </svg>
                    </motion.div>
                  </div>

                  {/* Text Content */}
                  <div className="h-1/4 flex flex-col items-center justify-center p-4 text-center">
                    <h4 className="text-sm md:text-base font-bold text-white mb-1">
                      {plan.name}
                    </h4>
                    <p className="text-xs text-white/60 uppercase tracking-wider">Open</p>
                  </div>
                </div>

                {/* Glow Effect on Hover */}
                <motion.div
                  className="absolute -inset-1 bg-gradient-to-r from-green-500/20 to-emerald-500/20 rounded-2xl blur-xl -z-10"
                  initial={{ opacity: 0 }}
                  animate={{
                    opacity: hoveredIndex === index ? 1 : 0,
                  }}
                  transition={{ duration: 0.5 }}
                />
              </motion.div>
            ))}
          </div>
        </div>

        {/* Lightbox Modal */}
        <AnimatePresence>
          {selectedPlan !== null && (
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              transition={{ duration: 0.3 }}
              className="fixed inset-0 bg-black/95 backdrop-blur-sm z-50 flex items-center justify-center p-4"
              onClick={() => setSelectedPlan(null)}
            >
              {/* Close Button */}
              <motion.button
                initial={{ opacity: 0, scale: 0.8 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0, scale: 0.8 }}
                onClick={() => setSelectedPlan(null)}
                className="absolute top-6 right-6 w-12 h-12 bg-white/10 hover:bg-white/20 backdrop-blur-sm rounded-full flex items-center justify-center transition-all z-10 group"
              >
                <svg
                  className="w-6 h-6 text-white group-hover:rotate-90 transition-transform duration-300"
                  fill="none"
                  viewBox="0 0 24 24"
                  stroke="currentColor"
                >
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    strokeWidth={2}
                    d="M6 18L18 6M6 6l12 12"
                  />
                </svg>
              </motion.button>

              {/* Previous Button */}
              {selectedPlan > 0 && (
                <motion.button
                  initial={{ opacity: 0, x: -20 }}
                  animate={{ opacity: 1, x: 0 }}
                  whileHover={{ scale: 1.1, x: -5 }}
                  onClick={(e) => {
                    e.stopPropagation();
                    setSelectedPlan(selectedPlan - 1);
                  }}
                  className="absolute left-6 w-12 h-12 bg-white/10 hover:bg-white/20 backdrop-blur-sm rounded-full flex items-center justify-center transition-all z-10"
                >
                  <svg className="w-6 h-6 text-white" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 19l-7-7 7-7" />
                  </svg>
                </motion.button>
              )}

              {/* Next Button */}
              {selectedPlan < floorPlans.length - 1 && (
                <motion.button
                  initial={{ opacity: 0, x: 20 }}
                  animate={{ opacity: 1, x: 0 }}
                  whileHover={{ scale: 1.1, x: 5 }}
                  onClick={(e) => {
                    e.stopPropagation();
                    setSelectedPlan(selectedPlan + 1);
                  }}
                  className="absolute right-6 w-12 h-12 bg-white/10 hover:bg-white/20 backdrop-blur-sm rounded-full flex items-center justify-center transition-all z-10"
                >
                  <svg className="w-6 h-6 text-white" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
                  </svg>
                </motion.button>
              )}

              {/* Image Container */}
              <motion.div
                initial={{ scale: 0.8, opacity: 0 }}
                animate={{ scale: 1, opacity: 1 }}
                exit={{ scale: 0.8, opacity: 0 }}
                transition={{ duration: 0.3, type: 'spring' }}
                className="relative max-w-6xl w-full h-[85vh]"
                onClick={(e) => e.stopPropagation()}
              >
                <div className="relative w-full h-full bg-white rounded-2xl overflow-hidden shadow-2xl">
                  <Image
                    src={floorPlans[selectedPlan].image}
                    alt={floorPlans[selectedPlan].name}
                    fill
                    className="object-contain p-8"
                  />
                </div>

                {/* Image Info */}
                <motion.div
                  initial={{ y: 20, opacity: 0 }}
                  animate={{ y: 0, opacity: 1 }}
                  transition={{ delay: 0.2 }}
                  className="absolute -bottom-16 left-0 right-0 text-center"
                >
                  <h3 className="text-2xl font-bold text-white mb-2">
                    {floorPlans[selectedPlan].name}
                  </h3>
                  <p className="text-white/60">
                    {selectedPlan + 1} of {floorPlans.length}
                  </p>
                </motion.div>
              </motion.div>
            </motion.div>
          )}
        </AnimatePresence>
      </div>
    </section>
  );
}
