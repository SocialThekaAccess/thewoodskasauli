'use client';

import Link from 'next/link';
import { motion } from 'framer-motion';
import Image from 'next/image';

export default function NotFound() {
  return (
    <div className="min-h-screen bg-gradient-to-br from-emerald-900 via-emerald-800 to-emerald-950 flex items-center justify-center relative overflow-hidden">
      {/* Background Pattern */}
      <div className="absolute inset-0 opacity-10">
        <div className="absolute inset-0" style={{
          backgroundImage: `radial-gradient(circle at 2px 2px, white 1px, transparent 0)`,
          backgroundSize: '40px 40px'
        }} />
      </div>

      {/* Decorative Forest Silhouettes */}
      <div className="absolute bottom-0 left-0 right-0 h-48 opacity-20">
        <svg viewBox="0 0 1200 200" className="w-full h-full">
          <path d="M0,100 L50,60 L100,100 L150,40 L200,100 L250,70 L300,100 L350,50 L400,100 L450,80 L500,100 L550,60 L600,100 L650,45 L700,100 L750,75 L800,100 L850,55 L900,100 L950,70 L1000,100 L1050,50 L1100,100 L1150,65 L1200,100 L1200,200 L0,200 Z" 
                fill="currentColor" 
                className="text-emerald-950" />
        </svg>
      </div>

      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center relative z-10">
        {/* Logo */}
        <motion.div
          initial={{ opacity: 0, y: -20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          className="mb-8"
        >
          <Image
            src="/images/logo.webp"
            alt="The Woods Kasauli"
            width={200}
            height={80}
            className="mx-auto"
          />
        </motion.div>

        {/* 404 Number */}
        <motion.div
          initial={{ scale: 0.8, opacity: 0 }}
          animate={{ scale: 1, opacity: 1 }}
          transition={{ duration: 0.8, delay: 0.2 }}
          className="mb-6"
        >
          <h1 className="text-[150px] sm:text-[200px] font-black text-white/10 leading-none select-none">
            404
          </h1>
        </motion.div>

        {/* Content */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.4 }}
          className="space-y-6 -mt-24 sm:-mt-32"
        >
          <h2 className="text-4xl sm:text-5xl lg:text-6xl font-bold text-white mb-4">
            Lost in the Woods?
          </h2>
          
          <p className="text-xl sm:text-2xl text-emerald-100 max-w-2xl mx-auto leading-relaxed">
            It seems you've wandered off the beaten path. This page doesn't exist in our serene hills.
          </p>

          {/* CTA Buttons */}
          <div className="flex flex-col sm:flex-row gap-4 justify-center items-center pt-8">
            <motion.div
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
            >
              <Link
                href="/"
                className="inline-flex items-center px-8 py-4 bg-white text-emerald-900 font-semibold rounded-full hover:bg-emerald-50 transition-all duration-300 shadow-lg hover:shadow-xl group"
              >
                <svg
                  className="w-5 h-5 mr-2 group-hover:-translate-x-1 transition-transform"
                  fill="none"
                  viewBox="0 0 24 24"
                  stroke="currentColor"
                >
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M10 19l-7-7m0 0l7-7m-7 7h18" />
                </svg>
                Return Home
              </Link>
            </motion.div>

            <motion.div
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
            >
              <Link
                href="/#contact"
                className="inline-flex items-center px-8 py-4 bg-emerald-700/50 backdrop-blur-sm text-white font-semibold rounded-full hover:bg-emerald-700 transition-all duration-300 border-2 border-white/20 hover:border-white/40"
              >
                Contact Us
                <svg
                  className="w-5 h-5 ml-2"
                  fill="none"
                  viewBox="0 0 24 24"
                  stroke="currentColor"
                >
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 8l7.89 5.26a2 2 0 002.22 0L21 8M5 19h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z" />
                </svg>
              </Link>
            </motion.div>
          </div>
        </motion.div>

        {/* Decorative Icons */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 1, delay: 0.8 }}
          className="mt-16 flex justify-center gap-8 text-white/30"
        >
          {/* Tree Icon */}
          <svg className="w-12 h-12" fill="currentColor" viewBox="0 0 24 24">
            <path d="M12 2L9 8h6l-3-6zm0 8L9 16h6l-3-6zm-1 8h2v6h-2v-6z" />
          </svg>
          
          {/* Mountain Icon */}
          <svg className="w-12 h-12" fill="currentColor" viewBox="0 0 24 24">
            <path d="M14 6l-3.75 5 2.85 3.8-1.6 1.2C9.81 13.75 7 10 7 10l-6 8h22L14 6z" />
          </svg>
          
          {/* Tree Icon */}
          <svg className="w-12 h-12" fill="currentColor" viewBox="0 0 24 24">
            <path d="M12 2L9 8h6l-3-6zm0 8L9 16h6l-3-6zm-1 8h2v6h-2v-6z" />
          </svg>
        </motion.div>
      </div>

      {/* Floating Animation Elements */}
      <motion.div
        animate={{
          y: [0, -20, 0],
          opacity: [0.3, 0.6, 0.3],
        }}
        transition={{
          duration: 4,
          repeat: Infinity,
          ease: "easeInOut"
        }}
        className="absolute top-20 left-10 w-2 h-2 bg-white rounded-full blur-sm"
      />
      
      <motion.div
        animate={{
          y: [0, -30, 0],
          opacity: [0.2, 0.5, 0.2],
        }}
        transition={{
          duration: 5,
          repeat: Infinity,
          ease: "easeInOut",
          delay: 1
        }}
        className="absolute top-40 right-20 w-3 h-3 bg-white rounded-full blur-sm"
      />
      
      <motion.div
        animate={{
          y: [0, -25, 0],
          opacity: [0.3, 0.7, 0.3],
        }}
        transition={{
          duration: 6,
          repeat: Infinity,
          ease: "easeInOut",
          delay: 2
        }}
        className="absolute bottom-40 left-1/4 w-2 h-2 bg-white rounded-full blur-sm"
      />
    </div>
  );
}
