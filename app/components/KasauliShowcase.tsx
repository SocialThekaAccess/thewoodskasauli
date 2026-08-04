'use client';

import { motion, AnimatePresence } from 'framer-motion';
import Image from 'next/image';
import { useState } from 'react';

const galleryImages = [
  { src: '/images/Villas-1.jpeg', title: 'Villa Exterior View', category: 'Villas' },
  { src: '/images/FRONT-VILLA-v2.jpg', title: 'Front Villa', category: 'Villas' },
  { src: '/images/Nature.webp', title: 'Natural Beauty', category: 'Nature' },
  { src: '/images/Wide-Shot.jpeg', title: 'Panoramic View', category: 'Landscape' },
  { src: '/images/Villas-2.jpeg', title: 'Mountain View Villas', category: 'Villas' },
  { src: '/images/Villas-3.jpeg', title: 'Evening Villas', category: 'Villas' },
  { src: '/images/VIllas-HIgh-Render.webp', title: 'Aerial View', category: 'Villas' },
  { src: '/images/Wilderness.webp', title: 'Wilderness', category: 'Nature' },
  { src: '/images/Serenity.webp', title: 'Serenity', category: 'Nature' },
  { src: '/images/Landscape-Image-Villas-Low-Res.webp', title: 'Landscape View', category: 'Landscape' },
  { src: '/images/The-Woods-Kasauli-Image-02.webp', title: 'The Woods', category: 'Villas' },
];

const categories = ['All', 'Villas', 'Nature', 'Landscape'];

export default function KasauliShowcase() {
  const [selectedCategory, setSelectedCategory] = useState('All');
  const [selectedImage, setSelectedImage] = useState<number | null>(null);
  const [hoveredIndex, setHoveredIndex] = useState<number | null>(null);

  const filteredImages = galleryImages;

  return (
    <section className="py-20 bg-gradient-to-b from-white to-slate-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Masonry Grid Gallery */}
        <motion.div
          layout
          className="columns-1 sm:columns-2 lg:columns-3 gap-4 space-y-4"
        >
          <AnimatePresence mode="popLayout">
            {filteredImages.map((image, index) => (
              <motion.div
                key={image.src}
                layout
                initial={{ opacity: 0, scale: 0.8 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0, scale: 0.8 }}
                transition={{ duration: 0.5, delay: index * 0.05 }}
                className="relative group cursor-pointer break-inside-avoid mb-4"
                onMouseEnter={() => setHoveredIndex(index)}
                onMouseLeave={() => setHoveredIndex(null)}
                onClick={() => setSelectedImage(index)}
              >
                {/* Image Container */}
                <div className="relative w-full overflow-hidden rounded-xl shadow-lg">
                  <div className="relative w-full" style={{ aspectRatio: index === 1 ? '16/9' : 'auto' }}>
                    <Image
                      src={image.src}
                      alt={image.title}
                      width={600}
                      height={400}
                      className="w-full h-auto object-cover transition-transform duration-700 group-hover:scale-110"
                    />
                  </div>
                  
                  {/* Gradient Overlay */}
                  <div className="absolute inset-0 bg-gradient-to-t from-black/70 via-black/20 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500" />
                  
                  {/* Content Overlay */}
                  <motion.div
                    initial={{ opacity: 0, y: 20 }}
                    animate={{
                      opacity: hoveredIndex === index ? 1 : 0,
                      y: hoveredIndex === index ? 0 : 20,
                    }}
                    transition={{ duration: 0.3 }}
                    className="absolute inset-0 flex flex-col justify-end p-4 z-10"
                  >
                    <span className="inline-block px-3 py-1 bg-white/20 backdrop-blur-sm rounded-full text-xs font-semibold text-white mb-2 w-fit">
                      {image.category}
                    </span>
                    <h3 className="text-lg font-bold text-white mb-1">
                      {image.title}
                    </h3>
                    <p className="text-white/80 text-xs">Click to view full size</p>
                  </motion.div>

                  {/* Zoom Icon */}
                  <motion.div
                    initial={{ scale: 0, rotate: -180 }}
                    animate={{
                      scale: hoveredIndex === index ? 1 : 0,
                      rotate: hoveredIndex === index ? 0 : -180,
                    }}
                    transition={{ duration: 0.4 }}
                    className="absolute top-3 right-3 w-10 h-10 bg-white/20 backdrop-blur-sm rounded-full flex items-center justify-center z-20"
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

                  {/* Border Animation */}
                  <motion.div
                    className="absolute inset-0 border-2 border-white/0 group-hover:border-white/40 rounded-xl transition-all duration-500"
                    animate={{
                      boxShadow:
                        hoveredIndex === index
                          ? [
                              '0 0 0 0 rgba(255,255,255,0.2)',
                              '0 0 20px 5px rgba(255,255,255,0.3)',
                              '0 0 0 0 rgba(255,255,255,0.2)',
                            ]
                          : '0 0 0 0 rgba(255,255,255,0)',
                    }}
                    transition={{ duration: 1.5, repeat: Infinity }}
                  />
                </div>
              </motion.div>
            ))}
          </AnimatePresence>
        </motion.div>

        {/* Lightbox Modal */}
        <AnimatePresence>
          {selectedImage !== null && (
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              transition={{ duration: 0.3 }}
              className="fixed inset-0 bg-black/95 backdrop-blur-sm z-50 flex items-center justify-center p-4"
              onClick={() => setSelectedImage(null)}
            >
              {/* Close Button */}
              <motion.button
                initial={{ opacity: 0, scale: 0.8 }}
                animate={{ opacity: 1, scale: 1 }}
                onClick={() => setSelectedImage(null)}
                className="absolute top-6 right-6 w-12 h-12 bg-white/10 hover:bg-white/20 backdrop-blur-sm rounded-full flex items-center justify-center transition-all z-10 group"
              >
                <svg
                  className="w-6 h-6 text-white group-hover:rotate-90 transition-transform duration-300"
                  fill="none"
                  viewBox="0 0 24 24"
                  stroke="currentColor"
                >
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
                </svg>
              </motion.button>

              {/* Previous Button */}
              {selectedImage > 0 && (
                <motion.button
                  initial={{ opacity: 0, x: -20 }}
                  animate={{ opacity: 1, x: 0 }}
                  whileHover={{ scale: 1.1, x: -5 }}
                  onClick={(e) => {
                    e.stopPropagation();
                    setSelectedImage(selectedImage - 1);
                  }}
                  className="absolute left-6 w-12 h-12 bg-white/10 hover:bg-white/20 backdrop-blur-sm rounded-full flex items-center justify-center transition-all z-10"
                >
                  <svg className="w-6 h-6 text-white" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 19l-7-7 7-7" />
                  </svg>
                </motion.button>
              )}

              {/* Next Button */}
              {selectedImage < filteredImages.length - 1 && (
                <motion.button
                  initial={{ opacity: 0, x: 20 }}
                  animate={{ opacity: 1, x: 0 }}
                  whileHover={{ scale: 1.1, x: 5 }}
                  onClick={(e) => {
                    e.stopPropagation();
                    setSelectedImage(selectedImage + 1);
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
                className="relative max-w-7xl w-full h-[85vh]"
                onClick={(e) => e.stopPropagation()}
              >
                <div className="relative w-full h-full rounded-2xl overflow-hidden">
                  <Image
                    src={filteredImages[selectedImage].src}
                    alt={filteredImages[selectedImage].title}
                    fill
                    className="object-contain"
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
                    {filteredImages[selectedImage].title}
                  </h3>
                  <p className="text-white/60">
                    {filteredImages[selectedImage].category} • {selectedImage + 1} of {filteredImages.length}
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
