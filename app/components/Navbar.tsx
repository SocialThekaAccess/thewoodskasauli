'use client';

import { useState, useEffect } from 'react';
import Link from 'next/link';
import Image from 'next/image';
import { motion, AnimatePresence } from 'framer-motion';

export default function Navbar() {
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const [isScrolled, setIsScrolled] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 100);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const menuItems = [{ name: 'Villas', href: '/villas' }];

  const handleDownloadBrochure = () => {
    const link = document.createElement('a');
    link.href = '/images/The-Wood-Kasauli-Design.pdf';
    link.download = 'The-Woods-Kasauli-Brochure.pdf';
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
  };

  return (
    <>
      <nav
        className={`fixed top-0 w-full z-50 transition-colors duration-500 ${
          isScrolled && !isMenuOpen ? 'bg-white/90 backdrop-blur-md shadow-sm' : ''
        }`}
      >
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex justify-between items-center h-16 sm:h-20 md:h-24">
            <Link href="/" className="flex items-center relative z-50">
              <Image
                src="/images/logo.webp"
                alt="The Woods Kasauli"
                width={280}
                height={90}
                className={`h-14 sm:h-16 md:h-20 w-auto drop-shadow-lg transition-all duration-300 ${
                  isScrolled && !isMenuOpen ? '' : 'invert'
                }`}
                priority
              />
            </Link>

            <button
              onClick={() => setIsMenuOpen(!isMenuOpen)}
              className={`p-3 sm:p-4 rounded-full backdrop-blur-xl transition-all duration-700 relative z-50 border ${
                isScrolled
                  ? 'bg-white/10 hover:bg-white/20 border-gray-900/20 hover:border-gray-900/40'
                  : 'bg-white/5 hover:bg-white/10 border-white/20 hover:border-white/40'
              }`}
              aria-label="Toggle menu"
            >
              <div className="w-5 h-5 sm:w-6 sm:h-6 flex flex-col justify-center items-center">
                <span
                  className={`block h-0.5 w-5 sm:w-6 rounded-full transition-all duration-700 ${
                    isScrolled && !isMenuOpen ? 'bg-gray-800' : 'bg-white'
                  } ${isMenuOpen ? 'rotate-45 translate-y-1.5' : '-translate-y-1'}`}
                />
                <span
                  className={`block h-0.5 w-5 sm:w-6 rounded-full transition-all duration-700 ${
                    isScrolled && !isMenuOpen ? 'bg-gray-800' : 'bg-white'
                  } ${isMenuOpen ? 'opacity-0' : 'opacity-100'}`}
                />
                <span
                  className={`block h-0.5 w-5 sm:w-6 rounded-full transition-all duration-700 ${
                    isScrolled && !isMenuOpen ? 'bg-gray-800' : 'bg-white'
                  } ${isMenuOpen ? '-rotate-45 -translate-y-1.5' : 'translate-y-1'}`}
                />
              </div>
            </button>
          </div>
        </div>
      </nav>

      <AnimatePresence>
        {isMenuOpen && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.8, ease: [0.43, 0.13, 0.23, 0.96] }}
            className="fixed inset-0 bg-emerald-900/95 backdrop-blur-lg z-40 flex items-center justify-center"
            onClick={() => setIsMenuOpen(false)}
          >
            <motion.div
              initial={{ scale: 0.8, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              exit={{ scale: 0.8, opacity: 0 }}
              transition={{ duration: 0.9, delay: 0.2, ease: [0.43, 0.13, 0.23, 0.96] }}
              className="flex flex-col items-center space-y-5 max-h-screen overflow-y-auto py-24"
              onClick={(e) => e.stopPropagation()}
            >
              {menuItems.map((item, index) => (
                <motion.div
                  key={item.name}
                  initial={{ opacity: 0, y: 30 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.8, delay: 0.2 + index * 0.08, ease: [0.43, 0.13, 0.23, 0.96] }}
                >
                  <Link
                    href={item.href}
                    onClick={() => setIsMenuOpen(false)}
                    className="text-3xl md:text-4xl font-bold text-white hover:text-emerald-200 transition-colors duration-500"
                  >
                    {item.name}
                  </Link>
                </motion.div>
              ))}

              <motion.div
                initial={{ opacity: 0, y: 30 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.8, delay: 0.5, ease: [0.43, 0.13, 0.23, 0.96] }}
                className="pt-8"
              >
                <button
                  onClick={() => {
                    handleDownloadBrochure();
                    setIsMenuOpen(false);
                  }}
                  className="flex items-center gap-3 px-8 py-4 bg-white text-emerald-900 font-semibold rounded-full hover:bg-emerald-50 transition-all duration-500 shadow-lg hover:shadow-xl group"
                >
                  <svg
                    className="w-6 h-6 group-hover:scale-110 transition-transform duration-500"
                    fill="none"
                    viewBox="0 0 24 24"
                    stroke="currentColor"
                  >
                    <path
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      strokeWidth={2}
                      d="M12 10v6m0 0l-3-3m3 3l3-3m2 8H7a2 2 0 01-2-2V5a2 2 0 012-2h5.586a1 1 0 01.707.293l5.414 5.414a1 1 0 01.293.707V19a2 2 0 01-2 2z"
                    />
                  </svg>
                  Download Brochure
                </button>
              </motion.div>
            </motion.div>

            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              transition={{ duration: 1, delay: 0.6 }}
              className="absolute bottom-10 left-0 right-0 text-center"
            >
              <p className="text-white/50 text-sm">The Woods Kasauli</p>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
