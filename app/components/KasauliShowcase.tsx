'use client';

import { motion, AnimatePresence } from 'framer-motion';
import Image from 'next/image';
import { useRef, useState } from 'react';

const galleryImages = [
  { src: '/images/Villas-1.jpeg', title: 'Villa Exterior View', category: 'Villas', type: 'image' as const },
  { src: '/images/FRONT-VILLA-v2.jpg', title: 'Front Villa', category: 'Villas', type: 'image' as const },
  { src: '/images/Nature.webp', title: 'Natural Beauty', category: 'Nature', type: 'image' as const },
  { src: '/images/Wide-Shot.jpeg', title: 'Panoramic View', category: 'Landscape', type: 'image' as const },
  { src: '/images/Villas-2.jpeg', title: 'Mountain View Villas', category: 'Villas', type: 'image' as const },
  { src: '/videos/The-Woods-Kasauli-01.mp4', title: 'Villa Showcase', category: 'Villas', type: 'video' as const, thumbnailTime: 1.0 },
  { src: '/images/Villas-3.jpeg', title: 'Evening Villas', category: 'Villas', type: 'image' as const },
  { src: '/videos/The-Woods-Kasauli-03.mp4', title: 'Nature Views', category: 'Nature', type: 'video' as const, thumbnailTime: 2.0 },
  { src: '/images/VIllas-HIgh-Render.webp', title: 'Aerial View', category: 'Villas', type: 'image' as const },
  { src: '/images/Wilderness.webp', title: 'Wilderness', category: 'Nature', type: 'image' as const },
  { src: '/videos/THE-WOODS-KASAULI-2.mp4', title: 'Property Tour', category: 'Landscape', type: 'video' as const, thumbnailTime: 1.5 },
  { src: '/images/Serenity.webp', title: 'Serenity', category: 'Nature', type: 'image' as const },
  { src: '/images/Landscape-Image-Villas-Low-Res.webp', title: 'Landscape View', category: 'Landscape', type: 'image' as const },
  { src: '/images/The-Woods-Kasauli-Image-02.webp', title: 'The Woods', category: 'Villas', type: 'image' as const },
];

type GalleryItem = (typeof galleryImages)[number];

function GalleryCard({
  image,
  index,
  onOpen,
}: {
  image: GalleryItem;
  index: number;
  onOpen: () => void;
}) {
  // Har card ka apna local hover state -> baaki cards re-render nahi honge
  const [isHovered, setIsHovered] = useState(false);
  const [hasError, setHasError] = useState(false);
  const videoRef = useRef<HTMLVideoElement | null>(null);
  const playPromiseRef = useRef<Promise<void> | null>(null);

  const handleEnter = () => {
    setIsHovered(true);
    const video = videoRef.current;
    if (image.type === 'video' && video) {
      // Wait for video to be ready
      if (video.readyState >= 3) {
        const p = video.play();
        if (p !== undefined) {
          playPromiseRef.current = p;
          p.catch((err) => {
            if (err.name !== 'AbortError') console.error('Video play error:', err);
          });
        }
      } else {
        // If not ready, wait for it
        const playWhenReady = () => {
          video.play().catch((err) => {
            if (err.name !== 'AbortError') console.error('Video play error:', err);
          });
        };
        video.addEventListener('canplay', playWhenReady, { once: true });
      }
    }
  };

  const handleLeave = () => {
    setIsHovered(false);
    const video = videoRef.current;
    if (image.type === 'video' && video) {
      const finish = () => {
        video.pause();
        video.currentTime = 0;
      };
      if (playPromiseRef.current) {
        playPromiseRef.current.then(finish).catch(() => {});
      } else {
        finish();
      }
    }
  };

  return (
    <motion.div
      initial={{ opacity: 0, scale: 0.8 }}
      animate={{ opacity: 1, scale: 1 }}
      transition={{ duration: 0.5, delay: index * 0.05 }}
      className="relative group cursor-pointer break-inside-avoid mb-4"
      onMouseEnter={handleEnter}
      onMouseLeave={handleLeave}
      onClick={onOpen}
    >
      <div className="relative w-full overflow-hidden rounded-xl shadow-lg bg-slate-200">
        {/* Fixed aspect-ratio -> container kabhi collapse/blank nahi hoga */}
        <div className="relative w-full aspect-[4/3]">
          {hasError ? (
            <div className="absolute inset-0 flex items-center justify-center text-slate-400 text-sm bg-slate-100">
              Media unavailable
            </div>
          ) : image.type === 'video' ? (
            <video
              ref={videoRef}
              src={image.src}
              className="absolute inset-0 w-full h-full object-cover transition-transform duration-700 group-hover:scale-110"
              muted
              loop
              playsInline
              preload="auto"
              onError={(e) => {
                console.error('Video load error:', image.src, e);
                setHasError(true);
              }}
              onLoadedMetadata={(e) => {
                console.log('Video metadata loaded:', image.src);
                // Use custom thumbnail time or default to 1 second
                const video = e.currentTarget;
                const thumbnailTime = (image.type === 'video' && 'thumbnailTime' in image) ? (image as any).thumbnailTime : 1.0;
                video.currentTime = thumbnailTime as number;
              }}
              onSeeked={(e) => {
                // After seeking to 0.2s, pause to show thumbnail
                const video = e.currentTarget;
                console.log('Video seeked to:', video.currentTime);
                video.pause();
              }}
              style={{ backgroundColor: '#1a1a1a' }}
            />
          ) : (
            <Image
              src={image.src}
              alt={image.title}
              fill
              sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 33vw"
              className="object-cover transition-transform duration-700 group-hover:scale-110"
              onError={() => setHasError(true)}
            />
          )}
        </div>

        {/* Gradient Overlay */}
        <div className="absolute inset-0 bg-gradient-to-t from-black/70 via-black/20 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500" />

        {/* Content Overlay */}
        <motion.div
          initial={false}
          animate={{ opacity: isHovered ? 1 : 0, y: isHovered ? 0 : 20 }}
          transition={{ duration: 0.3 }}
          className="absolute inset-0 flex flex-col justify-end p-4 z-10"
        >
          <span className="inline-block px-3 py-1 bg-white/20 backdrop-blur-sm rounded-full text-xs font-semibold text-white mb-2 w-fit">
            {image.category}
          </span>
          <h3 className="text-lg font-bold text-white mb-1">{image.title}</h3>
          <p className="text-white/80 text-xs">Click to view full size</p>
        </motion.div>

        {/* Zoom Icon (images only) */}
        {image.type !== 'video' && (
          <motion.div
            initial={false}
            animate={{ scale: isHovered ? 1 : 0, rotate: isHovered ? 0 : -180 }}
            transition={{ duration: 0.4 }}
            className="absolute top-3 right-3 w-10 h-10 bg-white/20 backdrop-blur-sm rounded-full flex items-center justify-center z-20"
          >
            <svg className="w-5 h-5 text-white" fill="none" viewBox="0 0 24 24" stroke="currentColor">
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                strokeWidth={2}
                d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0zM10 7v3m0 0v3m0-3h3m-3 0H7"
              />
            </svg>
          </motion.div>
        )}

        {/* Border glow only while hovered -> avoids infinite animation running on every card at once */}
        {isHovered && (
          <motion.div
            className="absolute inset-0 border-2 border-white/40 rounded-xl pointer-events-none"
            animate={{
              boxShadow: [
                '0 0 0 0 rgba(255,255,255,0.2)',
                '0 0 20px 5px rgba(255,255,255,0.3)',
                '0 0 0 0 rgba(255,255,255,0.2)',
              ],
            }}
            transition={{ duration: 1.5, repeat: Infinity }}
          />
        )}
      </div>
    </motion.div>
  );
}

export default function KasauliShowcase() {
  const [selectedImage, setSelectedImage] = useState<number | null>(null);

  return (
    <section className="py-20 bg-gradient-to-b from-white to-slate-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="columns-1 sm:columns-2 lg:columns-3 gap-4 space-y-4">
          {galleryImages.map((image, index) => (
            <GalleryCard
              key={`gallery-${index}`}
              image={image}
              index={index}
              onOpen={() => setSelectedImage(index)}
            />
          ))}
        </div>

        {/* Lightbox Modal */}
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

            {selectedImage < galleryImages.length - 1 && (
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

            <motion.div
              initial={{ scale: 0.8, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              exit={{ scale: 0.8, opacity: 0 }}
              transition={{ duration: 0.3, type: 'spring' }}
              className="relative max-w-7xl w-full h-[85vh]"
              onClick={(e) => e.stopPropagation()}
            >
              <div className="relative w-full h-full rounded-2xl overflow-hidden">
                {galleryImages[selectedImage].type === 'video' ? (
                  <video
                    src={galleryImages[selectedImage].src}
                    className="w-full h-full object-contain"
                    controls
                    autoPlay
                    loop
                  />
                ) : (
                  <Image
                    src={galleryImages[selectedImage].src}
                    alt={galleryImages[selectedImage].title}
                    fill
                    className="object-contain"
                  />
                )}
              </div>

              <motion.div
                initial={{ y: 20, opacity: 0 }}
                animate={{ y: 0, opacity: 1 }}
                transition={{ delay: 0.2 }}
                className="absolute -bottom-16 left-0 right-0 text-center"
              >
                <h3 className="text-2xl font-bold text-white mb-2">
                  {galleryImages[selectedImage].title}
                </h3>
                <p className="text-white/60">
                  {galleryImages[selectedImage].category} • {selectedImage + 1} of {galleryImages.length}
                </p>
              </motion.div>
            </motion.div>
          </motion.div>
        )}
      </div>
    </section>
  );
}