'use client';

import { motion, AnimatePresence } from 'framer-motion';
import Image from 'next/image';
import { useState, useRef } from 'react';

const bentoItems = [
  {
    src: '/images/SecondFloorPlans.webp',
    title: 'Second Floor',
    subtitle: 'Layout',
    gridClass: 'col-span-6 md:col-span-3 row-span-2',
    type: 'image',
  },
  {
    src: '/images/SitePlans.webp',
    title: 'Site Layout',
    subtitle: '',
    gridClass: 'col-span-6 md:col-span-3 row-span-2',
    type: 'image',
  },
  {
    src: '/images/GroundFloorPlans.webp',
    title: 'Ground Floor',
    subtitle: 'Layout',
    gridClass: 'col-span-6 md:col-span-3 row-span-2',
    type: 'image',
  },
  {
    src: '/images/FirstFloorPlans.webp',
    title: 'First Floor',
    subtitle: 'Layout',
    gridClass: 'col-span-6 md:col-span-3 row-span-2',
    type: 'image',
  },
  {
    src: '/videos/The-Woods-Kasauli-01.mp4',
    title: 'Villa Showcase',
    subtitle: 'Video',
    gridClass: 'col-span-6 md:col-span-2 row-span-1',
    type: 'video',
  },
  {
    src: '/videos/The-Woods-Kasauli-03.mp4',
    title: 'Nature Views',
    subtitle: 'Video',
    gridClass: 'col-span-6 md:col-span-2 row-span-1',
    type: 'video',
  },
  {
    src: '/videos/THE-WOODS-KASAULI-2.mp4',
    title: 'Property Tour',
    subtitle: 'Video',
    gridClass: 'col-span-6 md:col-span-2 row-span-1',
    type: 'video',
  },
];

export default function Gallery() {
  const [selectedImage, setSelectedImage] = useState<number | null>(null);
  const [hoveredIndex, setHoveredIndex] = useState<number | null>(null);
  const videoRefs = useRef<{ [key: number]: HTMLVideoElement | null }>({});
  const playPromises = useRef<{ [key: number]: Promise<void> | null }>({});

  return (
    <section className="py-20 bg-[#0a4d3c] relative overflow-hidden">
      {/* Decorative Background Text */}
      <div className="absolute inset-0 flex items-center justify-center pointer-events-none opacity-[0.08]">
        <h2 className="text-[10rem] md:text-[15rem] lg:text-[20rem] font-black text-white tracking-widest whitespace-nowrap">
          THE FLOOR PLANS
        </h2>
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        {/* Bento Grid */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          viewport={{ once: true }}
          className="grid grid-cols-6 auto-rows-[250px] gap-4"
        >
          {bentoItems.map((item, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, scale: 0.9 }}
              whileInView={{ opacity: 1, scale: 1 }}
              transition={{ duration: 0.6, delay: index * 0.1 }}
              viewport={{ once: true }}
              className={`${item.gridClass} relative group cursor-pointer rounded-2xl overflow-hidden`}
              onMouseEnter={() => {
                setHoveredIndex(index);
                if (item.type === 'video' && videoRefs.current[index]) {
                  const video = videoRefs.current[index];
                  if (video) {
                    const promise = video.play();
                    if (promise !== undefined) {
                      playPromises.current[index] = promise;
                      promise.catch((error) => {
                        // Ignore the error if it's just an AbortError
                        if (error.name !== 'AbortError') {
                          console.error('Video play error:', error);
                        }
                      });
                    }
                  }
                }
              }}
              onMouseLeave={() => {
                setHoveredIndex(null);
                if (item.type === 'video' && videoRefs.current[index]) {
                  const video = videoRefs.current[index];
                  if (video && playPromises.current[index]) {
                    playPromises.current[index]?.then(() => {
                      video.pause();
                      video.currentTime = 0;
                    }).catch(() => {
                      // Ignore errors
                    });
                  }
                }
              }}
              onClick={() => setSelectedImage(index)}
            >
              {/* Background Image or Video */}
              <div className="absolute inset-0">
                {item.type === 'video' ? (
                  <video
                    ref={(el) => {
                      if (el) {
                        videoRefs.current[index] = el;
                        el.load();
                      }
                    }}
                    src={item.src}
                    className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110"
                    muted
                    loop
                    playsInline
                    preload="auto"
                    style={{ backgroundColor: 'transparent' }}
                  />
                ) : (
                  <Image
                    src={item.src}
                    alt={item.title}
                    fill
                    sizes="(max-width: 768px) 100vw, 50vw"
                    className="object-cover transition-transform duration-700 group-hover:scale-110"
                  />
                )}
                
                {/* Dark Overlay */}
                <div className="absolute inset-0 bg-gradient-to-t from-black/70 via-black/30 to-transparent" />
                
                {/* Hover Overlay */}
                <motion.div
                  initial={false}
                  animate={{
                    opacity: hoveredIndex === index ? 1 : 0,
                  }}
                  transition={{ duration: 0.3 }}
                  className="absolute inset-0 bg-black/40"
                />
              </div>

              {/* Content */}
              <div className="absolute inset-0 flex flex-col items-center justify-center text-center p-6 z-10">
                <motion.div
                  initial={{ y: 20, opacity: 0 }}
                  whileInView={{ y: 0, opacity: 1 }}
                  transition={{ duration: 0.5, delay: index * 0.1 + 0.3 }}
                  viewport={{ once: true }}
                >
                  <h3 className="text-3xl md:text-4xl font-bold text-white mb-2">
                    {item.title}
                  </h3>
                  {item.subtitle && (
                    <p className="text-2xl md:text-3xl font-light text-white/90">
                      {item.subtitle}
                    </p>
                  )}
                </motion.div>

                {/* Icon Indicator */}
                <motion.div
                  initial={{ scale: 0, opacity: 0 }}
                  animate={{
                    scale: hoveredIndex === index ? 1 : 0,
                    opacity: hoveredIndex === index ? 1 : 0,
                  }}
                  transition={{ duration: 0.3 }}
                  className="absolute bottom-6 right-6"
                >
                  {item.type === 'video' ? (
                    <div className="w-16 h-16 bg-white/20 backdrop-blur-sm border-2 border-white/60 rounded-full flex items-center justify-center">
                      <svg className="w-8 h-8 text-white" fill="currentColor" viewBox="0 0 24 24">
                        <path d="M8 5v14l11-7z" />
                      </svg>
                    </div>
                  ) : (
                    <div className="w-16 h-16 border-2 border-white/60 rounded-lg grid grid-cols-2 gap-1 p-2">
                      <div className="bg-white/60 rounded-sm"></div>
                      <div className="bg-white/60 rounded-sm"></div>
                      <div className="bg-white/60 rounded-sm"></div>
                      <div className="bg-white/60 rounded-sm"></div>
                    </div>
                  )}
                </motion.div>
              </div>

              {/* Border Animation */}
              <motion.div
                className="absolute inset-0 border-2 border-white/0 group-hover:border-white/40 rounded-2xl transition-all duration-500"
                animate={{
                  boxShadow:
                    hoveredIndex === index
                      ? [
                          '0 0 0 0 rgba(255,255,255,0.1)',
                          '0 0 30px 5px rgba(255,255,255,0.3)',
                          '0 0 0 0 rgba(255,255,255,0.1)',
                        ]
                      : '0 0 0 0 rgba(255,255,255,0)',
                }}
                transition={{ duration: 2, repeat: Infinity }}
              />
            </motion.div>
          ))}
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
              <motion.button
                initial={{ opacity: 0, scale: 0.8 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0, scale: 0.8 }}
                transition={{ duration: 0.2 }}
                onClick={() => setSelectedImage(null)}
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
              {selectedImage > 0 && (
                <motion.button
                  initial={{ opacity: 0, x: -20 }}
                  animate={{ opacity: 1, x: 0 }}
                  exit={{ opacity: 0, x: -20 }}
                  whileHover={{ scale: 1.1, x: -5 }}
                  whileTap={{ scale: 0.9 }}
                  onClick={(e) => {
                    e.stopPropagation();
                    setSelectedImage(selectedImage - 1);
                  }}
                  className="absolute left-6 w-12 h-12 bg-white/10 hover:bg-white/20 backdrop-blur-sm rounded-full flex items-center justify-center transition-all z-10"
                >
                  <svg
                    className="w-6 h-6 text-white"
                    fill="none"
                    viewBox="0 0 24 24"
                    stroke="currentColor"
                  >
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 19l-7-7 7-7" />
                  </svg>
                </motion.button>
              )}

              {/* Next Button */}
              {selectedImage < bentoItems.length - 1 && (
                <motion.button
                  initial={{ opacity: 0, x: 20 }}
                  animate={{ opacity: 1, x: 0 }}
                  exit={{ opacity: 0, x: 20 }}
                  whileHover={{ scale: 1.1, x: 5 }}
                  whileTap={{ scale: 0.9 }}
                  onClick={(e) => {
                    e.stopPropagation();
                    setSelectedImage(selectedImage + 1);
                  }}
                  className="absolute right-6 w-12 h-12 bg-white/10 hover:bg-white/20 backdrop-blur-sm rounded-full flex items-center justify-center transition-all z-10"
                >
                  <svg
                    className="w-6 h-6 text-white"
                    fill="none"
                    viewBox="0 0 24 24"
                    stroke="currentColor"
                  >
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
                  </svg>
                </motion.button>
              )}

              {/* Media Container */}
              <motion.div
                initial={{ scale: 0.8, opacity: 0 }}
                animate={{ scale: 1, opacity: 1 }}
                exit={{ scale: 0.8, opacity: 0 }}
                transition={{ duration: 0.3, type: 'spring' }}
                className="relative max-w-7xl max-h-[85vh] w-full h-full"
                onClick={(e) => e.stopPropagation()}
              >
                <div className="relative w-full h-full rounded-2xl overflow-hidden shadow-2xl">
                  {bentoItems[selectedImage].type === 'video' ? (
                    <video
                      src={bentoItems[selectedImage].src}
                      className="w-full h-full object-contain"
                      controls
                      autoPlay
                      loop
                    />
                  ) : (
                    <Image
                      src={bentoItems[selectedImage].src}
                      alt={bentoItems[selectedImage].title}
                      fill
                      className="object-contain"
                    />
                  )}
                </div>
                
                {/* Image Info */}
                <motion.div
                  initial={{ y: 20, opacity: 0 }}
                  animate={{ y: 0, opacity: 1 }}
                  transition={{ delay: 0.2 }}
                  className="absolute bottom-0 left-0 right-0 bg-gradient-to-t from-black/80 to-transparent p-6 rounded-b-2xl"
                >
                  <h3 className="text-2xl font-bold text-white mb-2">
                    {bentoItems[selectedImage].title} {bentoItems[selectedImage].subtitle}
                  </h3>
                  <p className="text-white/80">
                    {selectedImage + 1} of {bentoItems.length}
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
