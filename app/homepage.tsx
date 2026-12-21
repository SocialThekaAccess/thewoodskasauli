'use client';

import { motion, AnimatePresence, useScroll, useTransform } from 'framer-motion';
import Image from 'next/image';
import Link from 'next/link';
import { useState, useEffect, useRef } from 'react';
import { FaEnvelope, FaMapMarkerAlt, FaPhone, FaWhatsapp } from 'react-icons/fa';
import { Swiper, SwiperSlide } from 'swiper/react';
import { Autoplay, Pagination, EffectCoverflow } from 'swiper/modules';
import {
  Building2,
  Zap,
  DoorClosed,
  Paintbrush,
  Wrench,
  LayoutGrid,
  Archive,
  UtensilsCrossed,
  ShowerHead,
  TreePine,
} from 'lucide-react';
import 'swiper/css';
import 'swiper/css/pagination';
import 'swiper/css/effect-coverflow';

const PHONE = '917901855951';
const whatsappLink = (text: string) => `https://wa.me/${PHONE}?text=${encodeURIComponent(text)}`;

// Lightbox: Esc/arrow keys + background scroll lock
function useLightbox(selected: number | null, total: number, setSelected: (v: number | null) => void) {
  useEffect(() => {
    if (selected === null) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setSelected(null);
      if (e.key === 'ArrowLeft' && selected > 0) setSelected(selected - 1);
      if (e.key === 'ArrowRight' && selected < total - 1) setSelected(selected + 1);
    };
    document.body.style.overflow = 'hidden';
    window.addEventListener('keydown', onKey);
    return () => {
      document.body.style.overflow = '';
      window.removeEventListener('keydown', onKey);
    };
  }, [selected, total, setSelected]);
}

// ============= NAVBAR COMPONENT =============
function Navbar() {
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
      <nav className={`fixed top-0 w-full z-50 transition-colors duration-500 ${isScrolled && !isMenuOpen ? 'bg-white/90 backdrop-blur-md shadow-sm' : ''}`}>
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex justify-between items-center h-24">
            <Link href="/" className="flex items-center relative z-50">
              <Image
                src="/images/logo.webp"
                alt="The Woods Kasauli"
                width={280}
                height={90}
                className={`h-20 w-auto drop-shadow-lg transition-all duration-300 ${
                  isScrolled && !isMenuOpen ? '' : 'invert'
                }`}
              />
            </Link>

            <button
              onClick={() => setIsMenuOpen(!isMenuOpen)}
              className={`p-4 rounded-full backdrop-blur-xl transition-all duration-700 relative z-50 border ${
                isScrolled 
                  ? 'bg-white/10 hover:bg-white/20 border-gray-900/20 hover:border-gray-900/40' 
                  : 'bg-white/5 hover:bg-white/10 border-white/20 hover:border-white/40'
              }`}
              aria-label="Toggle menu"
            >
              <div className="w-6 h-6 flex flex-col justify-center items-center">
                <span
                  className={`block h-0.5 w-6 rounded-full transition-all duration-700 ${
                    isScrolled && !isMenuOpen ? 'bg-gray-800' : 'bg-white'
                  } ${
                    isMenuOpen ? 'rotate-45 translate-y-1.5' : '-translate-y-1'
                  }`}
                />
                <span
                  className={`block h-0.5 w-6 rounded-full transition-all duration-700 ${
                    isScrolled && !isMenuOpen ? 'bg-gray-800' : 'bg-white'
                  } ${
                    isMenuOpen ? 'opacity-0' : 'opacity-100'
                  }`}
                />
                <span
                  className={`block h-0.5 w-6 rounded-full transition-all duration-700 ${
                    isScrolled && !isMenuOpen ? 'bg-gray-800' : 'bg-white'
                  } ${
                    isMenuOpen ? '-rotate-45 -translate-y-1.5' : 'translate-y-1'
                  }`}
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
                  onClick={() => { handleDownloadBrochure(); setIsMenuOpen(false); }}
                  className="flex items-center gap-3 px-8 py-4 bg-white text-emerald-900 font-semibold rounded-full hover:bg-emerald-50 transition-all duration-500 shadow-lg hover:shadow-xl group"
                >
                  <svg className="w-6 h-6 group-hover:scale-110 transition-transform duration-500" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 10v6m0 0l-3-3m3 3l3-3m2 8H7a2 2 0 01-2-2V5a2 2 0 012-2h5.586a1 1 0 01.707.293l5.414 5.414a1 1 0 01.293.707V19a2 2 0 01-2 2z" />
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

// ============= HERO COMPONENT =============
function Hero() {
  const videoRef = useRef<HTMLVideoElement>(null);
  const { scrollY } = useScroll();
  const videoY = useTransform(scrollY, [0, 800], [0, 200]);
  const textOpacity = useTransform(scrollY, [0, 500], [1, 0]);

  useEffect(() => {
    videoRef.current?.play().catch((error) => console.log('Video autoplay prevented:', error));
  }, []);

  const stats = [
    ['10', 'Private villas'],
    ['4 BHK', 'Across 3 floors'],
    ['10 km', 'Dharampur station'],
    ['60 km', 'Chandigarh airport'],
  ];

  return (
    <section className="relative min-h-screen flex flex-col overflow-hidden bg-[#0f1f18]">
      <motion.div style={{ y: videoY }} className="absolute inset-0">
        <video ref={videoRef} className="w-full h-full object-cover" autoPlay muted loop playsInline poster="/images/Wide-Shot.jpeg">
          <source src="/videos/The-Woods-Kasauli-01.mp4" type="video/mp4" />
        </video>
      </motion.div>
      <div className="absolute inset-0 bg-gradient-to-b from-black/60 via-black/30 to-[#0f1f18]" />

      <motion.div style={{ opacity: textOpacity }} className="relative z-10 flex-1 flex flex-col items-center justify-center px-4 pt-32 pb-12 text-center">
        <motion.p initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ duration: 1 }} className="text-amber-200 uppercase tracking-[0.35em] text-xs sm:text-sm mb-6">
          Kasauli · Himachal Pradesh
        </motion.p>
        <motion.h1
          initial={{ opacity: 0, y: 40 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 1, delay: 0.2 }}
          className={`font-bold text-4xl sm:text-5xl md:text-6xl lg:text-7xl text-white leading-tight drop-shadow-2xl px-4`}
        >
          Wake up above<br />
          <span className="text-amber-200">the pines</span>
        </motion.h1>
        <motion.p initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.8, delay: 0.5 }} className="mt-6 max-w-xl text-base sm:text-lg text-white/85 px-4">
          Ten luxury 4BHK villas in the heart of Kasauli. Own your home in the hills.
        </motion.p>
        <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.8, delay: 0.7 }} className="mt-8 sm:mt-10 flex flex-col sm:flex-row gap-3 sm:gap-4 px-4">
          <a href="#stay" className="px-6 sm:px-8 py-3 sm:py-4 text-sm sm:text-base rounded-full bg-amber-300 text-gray-900 font-semibold hover:bg-amber-200 transition text-center">Explore the villas</a>
          <a href="#contact" className="px-6 sm:px-8 py-3 sm:py-4 text-sm sm:text-base rounded-full border border-white/50 text-white font-semibold backdrop-blur-sm hover:bg-white/10 transition text-center">Plan a site visit</a>
        </motion.div>
      </motion.div>

      <div className="relative z-10 grid grid-cols-2 md:grid-cols-4 max-w-5xl w-full mx-auto px-4 pb-8 sm:pb-10 gap-y-4 sm:gap-y-6 text-center">
        {stats.map(([value, label]) => (
          <div key={label} className="md:border-l border-white/20">
            <p className={`font-bold text-2xl sm:text-3xl text-white`}>{value}</p>
            <p className="text-[10px] sm:text-xs uppercase tracking-widest text-white/60 mt-1 px-2">{label}</p>
          </div>
        ))}
      </div>
    </section>
  );
}

// ============= PLACES TO VISIT =============
const places = [
  { name: 'Nature Trail', tag: 'At The Woods', text: 'Step out for a relaxed walk surrounded by greenery.', image: '/images/Natural Trail.webp' },
  { name: 'Monkey Point', tag: '15 km away', text: 'The highest viewpoint in Kasauli, with wide views of the hills.', image: '/images/Monkey Point.webp' },
  { name: 'Timber Trail, Parwanoo', tag: '22 km away', text: 'Take a ropeway ride across the valley.', image: '/images/Timber Trail.webp' },
  { name: 'Dharampur Station', tag: '10 km away', text: 'See the heritage Kalka-Shimla railway line.', image: '/images/Dharampur Railway.webp' },
];

function Experience() {
  return (
    <section id="experience" className="scroll-mt-24 py-16 sm:py-20 bg-white">
      <div className="max-w-5xl mx-auto px-4 sm:px-6">
        <h2 className="text-3xl sm:text-4xl md:text-5xl font-bold text-gray-900 text-center mb-3 sm:mb-4">Places to Visit Near Your Villa</h2>
        <p className="text-base sm:text-lg text-gray-600 text-center mb-8 sm:mb-12 px-4">Walks, viewpoints and day trips around The Woods Kasauli</p>
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-6 sm:gap-8">
          {places.map((place) => (
            <article key={place.name} className="rounded-2xl overflow-hidden bg-white border border-gray-200 shadow-lg">
              <div className="relative aspect-[4/3] bg-gray-100">
                <Image src={place.image} alt={place.name} fill sizes="(max-width: 640px) 100vw, 500px" className="object-cover" quality={85} loading="lazy" />
              </div>
              <div className="p-5 sm:p-6">
                <span className="inline-block px-3 py-1 rounded-full bg-emerald-100 text-emerald-800 text-xs sm:text-sm font-semibold mb-2 sm:mb-3">{place.tag}</span>
                <h3 className="text-xl sm:text-2xl font-bold text-gray-900 mb-2">{place.name}</h3>
                <p className="text-sm sm:text-base text-gray-600">{place.text}</p>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}

// ============= YOUR VILLA: FLOOR BY FLOOR =============
const floors = [
  { name: 'Ground Floor', heading: 'Where the family gathers', items: ['Living room', 'Dining area', 'Modular kitchen', '1 bedroom', 'Private lawn'], image: '/images/GroundFloorPlans.webp' },
  { name: 'First Floor', heading: 'Rest and unwind', items: ['2 bedrooms', 'Lounge', 'Wooden flooring in bedrooms', 'Built-in wardrobes'], image: '/images/FirstFloorPlans.webp' },
  { name: 'Second Floor', heading: 'Closest to the sky', items: ['1 bedroom', 'Gym space', 'Open terrace', 'Covered terrace'], image: '/images/SecondFloorPlans.webp' },
];

function VillaStay() {
  const [active, setActive] = useState(0);
  const floor = floors[active];

  return (
    <section id="stay" className="py-16 sm:py-20 md:py-24 bg-[#f6f1e7]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <h2 className={`font-bold text-3xl sm:text-4xl md:text-5xl lg:text-6xl text-gray-900 text-center mb-8 sm:mb-10 px-4`}>Step inside <span className="text-emerald-800">your villa</span></h2>
        <div className="flex flex-wrap justify-center gap-2 sm:gap-3 mb-8 sm:mb-12 px-2">
          {floors.map((f, i) => (
            <button key={f.name} onClick={() => setActive(i)} aria-pressed={i === active} className={`px-4 sm:px-6 py-2 sm:py-3 rounded-full text-xs sm:text-sm font-semibold transition ${i === active ? 'bg-emerald-900 text-white shadow-lg' : 'bg-white text-gray-700 hover:bg-emerald-50'}`}>
              {f.name}
            </button>
          ))}
        </div>
        <motion.div key={floor.name} initial={{ opacity: 0, y: 24 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.5 }} className="grid lg:grid-cols-2 gap-6 sm:gap-8 md:gap-10 items-center">
          <div className="relative h-[300px] sm:h-[360px] md:h-[520px] bg-white rounded-2xl sm:rounded-3xl shadow-xl">
            <Image src={floor.image} alt={`${floor.name} plan`} fill sizes="(max-width: 1024px) 100vw, 50vw" className="object-contain p-4 sm:p-6" quality={90} priority={active === 0} />
          </div>
          <div className="px-2 sm:px-0">
            <h3 className={`font-bold text-2xl sm:text-3xl md:text-4xl text-gray-900 mb-4 sm:mb-6`}>{floor.heading}</h3>
            <ul className="space-y-3 sm:space-y-4">
              {floor.items.map((item) => (
                <li key={item} className="flex items-center gap-3 sm:gap-4 text-base sm:text-lg text-gray-700 border-b border-gray-300/60 pb-3 sm:pb-4">
                  <TreePine className="w-4 h-4 sm:w-5 sm:h-5 text-emerald-700 flex-shrink-0" /> {item}
                </li>
              ))}
            </ul>
            <a href="#contact" className="inline-block mt-6 sm:mt-8 px-6 sm:px-8 py-3 sm:py-4 text-sm sm:text-base rounded-full bg-gray-900 text-white font-semibold hover:bg-emerald-900 transition">Ask for price and availability</a>
          </div>
        </motion.div>
      </div>
    </section>
  );
}

// ============= FEATURES COMPONENT =============
function Features() {
  const features = [
    {
      title: 'Design-Driven',
      description: "Architecture that doesn't follow trends, it sets them. Every villa built with materials that age well, layouts that make sense, and details that reward a second look.",
    },
    {
      title: 'Ten Villas',
      description: "Limited by design, not accident. Just ten spacious 4BHK villas in a private enclave where exclusivity isn't a marketing term, it's just mathematics. No crowds, no compromises.",
    },
    {
      title: 'Premium Amenities',
      description: 'Be it a Fully-equipped gymnasium or landscaped gardens maintained to perfection. Every amenity reflects the same commitment to quality that defines these villas.',
    },
  ];

  return (
    <section className="py-16 sm:py-20 bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 sm:gap-10 md:gap-12 mb-12 sm:mb-16">
          {features.map((feature, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: index * 0.2 }}
              viewport={{ once: true }}
              className="text-center px-2"
            >
              <h3 className="text-xl sm:text-2xl font-bold text-gray-900 mb-3 sm:mb-4">{feature.title}</h3>
              <p className="text-sm sm:text-base text-gray-600 leading-relaxed">{feature.description}</p>
            </motion.div>
          ))}
        </div>

        <div className="flex justify-center mb-12 sm:mb-16">
          <button 
            onClick={() => { window.location.href = 'tel:+917901855951'; }}
            className="bg-gray-900 text-white px-6 sm:px-8 py-2.5 sm:py-3 text-sm sm:text-base rounded-full hover:bg-gray-800 transition flex items-center gap-2"
          >
            <svg className="w-4 h-4 sm:w-5 sm:h-5" fill="currentColor" viewBox="0 0 20 20">
              <path d="M2 3a1 1 0 011-1h2.153a1 1 0 01.986.836l.74 4.435a1 1 0 01-.54 1.06l-1.548.773a11.037 11.037 0 006.105 6.105l.774-1.548a1 1 0 011.059-.54l4.435.74a1 1 0 01.836.986V17a1 1 0 01-1 1h-2C7.82 18 2 12.18 2 5V3z" />
            </svg>
            Book A Call
          </button>
        </div>

        <div className="relative w-full h-[400px] sm:h-[500px] md:h-[600px] rounded-xl sm:rounded-2xl overflow-hidden">
          <Image src="/images/The-Woods-Kasauli-Image-02.webp" alt="The Woods Kasauli" fill className="object-cover" quality={90} loading="lazy" />
        </div>
      </div>
    </section>
  );
}

// ============= KASAULI SHOWCASE COMPONENT =============
const galleryImages = [
  { src: '/images/Villas-1.jpeg', title: 'Villa Exterior View', category: 'Villas', type: 'image' as const },
  { src: '/images/FRONT-VILLA-v2.jpg', title: 'Front Villa', category: 'Villas', type: 'image' as const },
  { src: '/images/Nature.webp', title: 'Natural Beauty', category: 'Nature', type: 'image' as const },
  { src: '/images/Wide-Shot.jpeg', title: 'Panoramic View', category: 'Landscape', type: 'image' as const },
  { src: '/images/Villas-2.jpeg', title: 'Mountain View Villas', category: 'Villas', type: 'image' as const },
  { src: '/videos/The-Woods-Kasauli-01.mp4', title: 'Villa Showcase', category: 'Villas', type: 'video' as const, thumbnailTime: 1.0, poster: '/images/Wide-Shot.jpeg' },
  { src: '/images/Villas-3.jpeg', title: 'Evening Villas', category: 'Villas', type: 'image' as const },
  { src: '/videos/The-Woods-Kasauli-03.mp4', title: 'Nature Views', category: 'Nature', type: 'video' as const, thumbnailTime: 2.0, poster: '/images/Nature.webp' },
  { src: '/images/VIllas-HIgh-Render.webp', title: 'Aerial View', category: 'Villas', type: 'image' as const },
  { src: '/images/Wilderness.webp', title: 'Wilderness', category: 'Nature', type: 'image' as const },
  { src: '/videos/THE-WOODS-KASAULI-2.mp4', title: 'Property Tour', category: 'Landscape', type: 'video' as const, thumbnailTime: 1.5, poster: '/images/Landscape-Image-Villas-Low-Res.webp' },
  { src: '/images/Serenity.webp', title: 'Serenity', category: 'Nature', type: 'image' as const },
  { src: '/images/Landscape-Image-Villas-Low-Res.webp', title: 'Landscape View', category: 'Landscape', type: 'image' as const },
  { src: '/images/The-Woods-Kasauli-Image-02.webp', title: 'The Woods', category: 'Villas', type: 'image' as const },
];

type GalleryItem = (typeof galleryImages)[number];

function GalleryCard({ image, index, onOpen }: { image: GalleryItem; index: number; onOpen: () => void; }) {
  const [isHovered, setIsHovered] = useState(false);
  const [hasError, setHasError] = useState(false);
  const videoRef = useRef<HTMLVideoElement | null>(null);

  // Video apne aap chalti rahe (hover ki zaroorat nahi)
  useEffect(() => {
    videoRef.current?.play().catch((err) => console.log('Video autoplay prevented:', err));
  }, []);

  return (
    <motion.div
      initial={{ opacity: 0, scale: 0.8 }}
      animate={{ opacity: 1, scale: 1 }}
      transition={{ duration: 0.5, delay: index * 0.05 }}
      className="relative group cursor-pointer break-inside-avoid mb-4"
      onMouseEnter={() => setIsHovered(true)}
      onMouseLeave={() => setIsHovered(false)}
      onClick={onOpen}
    >
      <div className="relative w-full overflow-hidden rounded-xl shadow-lg bg-slate-200">
        <div className="relative w-full aspect-[4/3]">
          {hasError ? (
            <div className="absolute inset-0 flex items-center justify-center text-slate-400 text-sm bg-slate-100">
              Media unavailable
            </div>
          ) : image.type === 'video' ? (
            <video
              ref={videoRef}
              src={image.src}
              poster={(image as any).poster || '/images/Wide-Shot.jpeg'}
              className="absolute inset-0 w-full h-full object-cover transition-transform duration-700 group-hover:scale-110"
              autoPlay
              muted
              loop
              playsInline
              preload="auto"
              onError={(e) => { console.error('Video load error:', image.src, e); setHasError(true); }}
              style={{ backgroundColor: '#2d3748' }}
            />
          ) : (
            <Image src={image.src} alt={image.title} fill sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 33vw" className="object-cover transition-transform duration-700 group-hover:scale-110" onError={() => setHasError(true)} quality={85} loading={index < 6 ? "eager" : "lazy"} />
          )}
        </div>

        <div className="absolute inset-0 bg-gradient-to-t from-black/70 via-black/20 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500" />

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

        {image.type !== 'video' && (
          <motion.div
            initial={false}
            animate={{ scale: isHovered ? 1 : 0, rotate: isHovered ? 0 : -180 }}
            transition={{ duration: 0.4 }}
            className="absolute top-3 right-3 w-10 h-10 bg-white/20 backdrop-blur-sm rounded-full flex items-center justify-center z-20"
          >
            <svg className="w-5 h-5 text-white" fill="none" viewBox="0 0 24 24" stroke="currentColor">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0zM10 7v3m0 0v3m0-3h3m-3 0H7" />
            </svg>
          </motion.div>
        )}

        {isHovered && (
          <motion.div
            className="absolute inset-0 border-2 border-white/40 rounded-xl pointer-events-none"
            animate={{ boxShadow: ['0 0 0 0 rgba(255,255,255,0.2)', '0 0 20px 5px rgba(255,255,255,0.3)', '0 0 0 0 rgba(255,255,255,0.2)'] }}
            transition={{ duration: 1.5, repeat: Infinity }}
          />
        )}
      </div>
    </motion.div>
  );
}

function KasauliShowcase() {
  const [selectedImage, setSelectedImage] = useState<number | null>(null);
  useLightbox(selectedImage, galleryImages.length, setSelectedImage);

  return (
    <section id="gallery" className="py-20 bg-gradient-to-b from-white to-slate-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="columns-1 sm:columns-2 lg:columns-3 gap-4 space-y-4">
          {galleryImages.map((image, index) => (
            <GalleryCard key={`gallery-${index}`} image={image} index={index} onOpen={() => setSelectedImage(index)} />
          ))}
        </div>

        {selectedImage !== null && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.3 }}
            className="fixed inset-0 bg-black/95 backdrop-blur-sm z-[60] flex items-center justify-center p-4"
            onClick={() => setSelectedImage(null)}
          >
            <motion.button
              initial={{ opacity: 0, scale: 0.8 }}
              animate={{ opacity: 1, scale: 1 }}
              onClick={() => setSelectedImage(null)}
              className="absolute top-6 right-6 w-12 h-12 bg-white/10 hover:bg-white/20 backdrop-blur-sm rounded-full flex items-center justify-center transition-all z-10 group"
            >
              <svg className="w-6 h-6 text-white group-hover:rotate-90 transition-transform duration-300" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
              </svg>
            </motion.button>

            {selectedImage > 0 && (
              <motion.button
                initial={{ opacity: 0, x: -20 }}
                animate={{ opacity: 1, x: 0 }}
                whileHover={{ scale: 1.1, x: -5 }}
                onClick={(e) => { e.stopPropagation(); setSelectedImage(selectedImage - 1); }}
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
                onClick={(e) => { e.stopPropagation(); setSelectedImage(selectedImage + 1); }}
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
                  <video src={galleryImages[selectedImage].src} className="w-full h-full object-contain" controls autoPlay loop />
                ) : (
                  <Image src={galleryImages[selectedImage].src} alt={galleryImages[selectedImage].title} fill className="object-contain" />
                )}
              </div>

              <motion.div
                initial={{ y: 20, opacity: 0 }}
                animate={{ y: 0, opacity: 1 }}
                transition={{ delay: 0.2 }}
                className="absolute -bottom-16 left-0 right-0 text-center"
              >
                <h3 className="text-2xl font-bold text-white mb-2">{galleryImages[selectedImage].title}</h3>
                <p className="text-white/60">{galleryImages[selectedImage].category} • {selectedImage + 1} of {galleryImages.length}</p>
              </motion.div>
            </motion.div>
          </motion.div>
        )}
      </div>
    </section>
  );
}

// ============= INVESTMENT COMPONENT =============
function Investment() {
  const benefits = [
    {
      title: '12 Month Tourism',
      description: "Kasauli welcomes visitors year-round, from summer escapees to winter wanderers. Unlike seasonal destinations, this hill station maintains steady footfall across all months, ensuring consistent rental demand and occupancy for your investment property.",
    },
    {
      title: 'Hospitality Benefits',
      description: "Stay when you want, earn when you don't. Your villa can generate premium rental income as a luxury holiday home during peak seasons while remaining your personal retreat whenever you choose. Dual-purpose ownership that pays for itself.",
    },
    {
      title: 'Property Appreciation',
      description: "Kasauli's established reputation, limited developable land, and increasing demand from urban buyers create strong fundamentals for long-term value appreciation. Invest in a market where scarcity meets desirability.",
    },
  ];

  return (
    <section className="py-20 bg-gradient-to-b from-slate-800 via-slate-700 to-slate-600 relative overflow-hidden">
      <div className="absolute inset-0 overflow-hidden pointer-events-none">
        <motion.div
          animate={{ scale: [1, 1.2, 1], opacity: [0.1, 0.2, 0.1] }}
          transition={{ duration: 8, repeat: Infinity }}
          className="absolute top-20 -left-40 w-96 h-96 bg-gradient-to-br from-white/10 to-transparent rounded-full blur-3xl"
        />
        <motion.div
          animate={{ scale: [1.2, 1, 1.2], opacity: [0.1, 0.2, 0.1] }}
          transition={{ duration: 10, repeat: Infinity }}
          className="absolute bottom-20 -right-40 w-96 h-96 bg-gradient-to-tl from-white/10 to-transparent rounded-full blur-3xl"
        />
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          viewport={{ once: true }}
          className="text-center mb-20"
        >
          <motion.h2
            initial={{ opacity: 0, y: 10 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            viewport={{ once: true }}
            className="text-4xl md:text-6xl font-black text-white mb-6 tracking-tight"
          >
            INVEST IN KASAULI'S <span className="italic">SERENITY</span>
          </motion.h2>
        </motion.div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 mb-16">
          {benefits.map((benefit, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: index * 0.2 }}
              viewport={{ once: true }}
              whileHover={{ y: -10 }}
              className="group relative"
            >
              <div className="relative h-full bg-white rounded-2xl p-8 shadow-lg hover:shadow-2xl transition-all duration-500 border border-gray-100">
                <h4 className="text-2xl font-bold text-gray-900 mb-4 group-hover:text-green-700 transition-colors duration-300">
                  {benefit.title}
                </h4>
                <p className="text-gray-600 leading-relaxed">{benefit.description}</p>
                <div className="absolute top-0 right-0 w-20 h-20 bg-gradient-to-br from-green-100 to-transparent rounded-bl-full opacity-0 group-hover:opacity-100 transition-opacity duration-500" />
              </div>
              <motion.div className="absolute -inset-1 bg-gradient-to-r from-green-500/20 to-emerald-500/20 rounded-2xl blur-xl -z-10 opacity-0 group-hover:opacity-100 transition-opacity duration-500" />
            </motion.div>
          ))}
        </div>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.6 }}
          viewport={{ once: true }}
          className="flex justify-center"
        >
          <motion.button
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
            onClick={() => { window.location.href = 'tel:+917901855951'; }}
            className="relative px-10 py-4 bg-gradient-to-r from-gray-900 to-gray-800 text-white text-lg font-semibold rounded-full shadow-lg hover:shadow-2xl transition-all duration-300 overflow-hidden group"
          >
            <span className="relative z-10 flex items-center gap-2">
              <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 20 20">
                <path d="M2 3a1 1 0 011-1h2.153a1 1 0 01.986.836l.74 4.435a1 1 0 01-.54 1.06l-1.548.773a11.037 11.037 0 006.105 6.105l.774-1.548a1 1 0 011.059-.54l4.435.74a1 1 0 01.836.986V17a1 1 0 01-1 1h-2C7.82 18 2 12.18 2 5V3z" />
              </svg>
              Book A Call
            </span>
            <motion.div
              className="absolute inset-0 bg-gradient-to-r from-transparent via-white/20 to-transparent"
              animate={{ x: ['-100%', '100%'] }}
              transition={{ duration: 2, repeat: Infinity, repeatDelay: 1 }}
            />
          </motion.button>
        </motion.div>
      </div>
    </section>
  );
}

// ============= COMPLETE HOME PAGE =============
export default function HomePage() {
  return (
    <>
      <Navbar />
      <main>
        <Hero />
        <Features />
        <Experience />
        <VillaStay />
        <KasauliShowcase />
        <Investment />
        <Architecture />
        <Amenities />
        <Excellence />
        <Location />
        <FAQ />
        <Contact />
      </main>
      <Footer />
      <a href={whatsappLink('Hello, I would like to know more about The Woods Kasauli.')} target="_blank" rel="noopener noreferrer" aria-label="Chat on WhatsApp" className="fixed bottom-4 right-4 sm:bottom-6 sm:right-6 z-30 w-12 h-12 sm:w-14 sm:h-14 rounded-full bg-[#25D366] text-white flex items-center justify-center shadow-2xl hover:scale-110 transition active:scale-95">
        <FaWhatsapp className="text-2xl sm:text-3xl" />
      </a>
    </>
  );
}

// ============= ARCHITECTURE COMPONENT =============
const floorPlans = [
  { name: 'Site Layout', image: '/images/SitePlans.webp' },
  { name: 'Ground Floor Layout', image: '/images/GroundFloorPlans.webp' },
  { name: 'First Floor Layout', image: '/images/FirstFloorPlans.webp' },
  { name: 'Second Floor Layout', image: '/images/SecondFloorPlans.webp' },
];

function Architecture() {
  const [selectedPlan, setSelectedPlan] = useState<number | null>(null);
  const [hoveredIndex, setHoveredIndex] = useState<number | null>(null);
  useLightbox(selectedPlan, floorPlans.length, setSelectedPlan);

  return (
    <section className="py-20 bg-gradient-to-b from-slate-50 to-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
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

        <motion.div
          initial={{ opacity: 0, scale: 0.95 }}
          whileInView={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.8 }}
          viewport={{ once: true }}
          className="relative w-full h-[600px] rounded-3xl overflow-hidden mb-20 shadow-2xl"
        >
          <Image src="/images/Landscape-Image-Villas-Low-Res.webp" alt="Villas Landscape" fill className="object-cover" quality={90} priority />
          <div className="absolute inset-0 bg-gradient-to-t from-black/30 to-transparent" />
        </motion.div>

        <div className="bg-[#0a4d3c] rounded-3xl p-8 md:p-12 relative overflow-hidden">
          <div className="absolute inset-0 flex items-center justify-center pointer-events-none opacity-[0.06]">
            <h2 className="text-[8rem] md:text-[12rem] lg:text-[15rem] font-black text-white tracking-widest whitespace-nowrap">
              THE FLOOR PLANS
            </h2>
          </div>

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
                <div className="bg-white/5 backdrop-blur-sm rounded-2xl overflow-hidden border border-white/10 hover:border-white/30 transition-all duration-500 aspect-[3/4]">
                  <div className="relative w-full h-3/4 bg-white/10">
                    <Image src={plan.image} alt={plan.name} fill sizes="(max-width: 768px) 50vw, 25vw" className="object-contain p-4 transition-transform duration-700 group-hover:scale-110" quality={85} loading="lazy" />
                    <motion.div
                      initial={false}
                      animate={{ opacity: hoveredIndex === index ? 1 : 0 }}
                      transition={{ duration: 0.3 }}
                      className="absolute inset-0 bg-gradient-to-t from-black/60 to-transparent"
                    />
                    <motion.div
                      initial={{ scale: 0, rotate: -180 }}
                      animate={{ scale: hoveredIndex === index ? 1 : 0, rotate: hoveredIndex === index ? 0 : -180 }}
                      transition={{ duration: 0.4 }}
                      className="absolute top-3 right-3 w-10 h-10 bg-white/20 backdrop-blur-sm rounded-full flex items-center justify-center"
                    >
                      <svg className="w-5 h-5 text-white" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0zM10 7v3m0 0v3m0-3h3m-3 0H7" />
                      </svg>
                    </motion.div>
                  </div>
                  <div className="h-1/4 flex flex-col items-center justify-center p-4 text-center">
                    <h4 className="text-sm md:text-base font-bold text-white mb-1">{plan.name}</h4>
                    <p className="text-xs text-white/60 uppercase tracking-wider">Open</p>
                  </div>
                </div>
                <motion.div
                  className="absolute -inset-1 bg-gradient-to-r from-green-500/20 to-emerald-500/20 rounded-2xl blur-xl -z-10"
                  initial={{ opacity: 0 }}
                  animate={{ opacity: hoveredIndex === index ? 1 : 0 }}
                  transition={{ duration: 0.5 }}
                />
              </motion.div>
            ))}
          </div>
        </div>

        <AnimatePresence>
          {selectedPlan !== null && (
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              transition={{ duration: 0.3 }}
              className="fixed inset-0 bg-black/95 backdrop-blur-sm z-[60] flex items-center justify-center p-4"
              onClick={() => setSelectedPlan(null)}
            >
              <motion.button
                initial={{ opacity: 0, scale: 0.8 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0, scale: 0.8 }}
                onClick={() => setSelectedPlan(null)}
                className="absolute top-6 right-6 w-12 h-12 bg-white/10 hover:bg-white/20 backdrop-blur-sm rounded-full flex items-center justify-center transition-all z-10 group"
              >
                <svg className="w-6 h-6 text-white group-hover:rotate-90 transition-transform duration-300" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
                </svg>
              </motion.button>

              {selectedPlan > 0 && (
                <motion.button
                  initial={{ opacity: 0, x: -20 }}
                  animate={{ opacity: 1, x: 0 }}
                  whileHover={{ scale: 1.1, x: -5 }}
                  onClick={(e) => { e.stopPropagation(); setSelectedPlan(selectedPlan - 1); }}
                  className="absolute left-6 w-12 h-12 bg-white/10 hover:bg-white/20 backdrop-blur-sm rounded-full flex items-center justify-center transition-all z-10"
                >
                  <svg className="w-6 h-6 text-white" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 19l-7-7 7-7" />
                  </svg>
                </motion.button>
              )}

              {selectedPlan < floorPlans.length - 1 && (
                <motion.button
                  initial={{ opacity: 0, x: 20 }}
                  animate={{ opacity: 1, x: 0 }}
                  whileHover={{ scale: 1.1, x: 5 }}
                  onClick={(e) => { e.stopPropagation(); setSelectedPlan(selectedPlan + 1); }}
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
                className="relative max-w-6xl w-full h-[85vh]"
                onClick={(e) => e.stopPropagation()}
              >
                <div className="relative w-full h-full bg-white rounded-2xl overflow-hidden shadow-2xl">
                  <Image src={floorPlans[selectedPlan].image} alt={floorPlans[selectedPlan].name} fill className="object-contain p-8" />
                </div>
                <motion.div
                  initial={{ y: 20, opacity: 0 }}
                  animate={{ y: 0, opacity: 1 }}
                  transition={{ delay: 0.2 }}
                  className="absolute -bottom-16 left-0 right-0 text-center"
                >
                  <h3 className="text-2xl font-bold text-white mb-2">{floorPlans[selectedPlan].name}</h3>
                  <p className="text-white/60">{selectedPlan + 1} of {floorPlans.length}</p>
                </motion.div>
              </motion.div>
            </motion.div>
          )}
        </AnimatePresence>
      </div>
    </section>
  );
}

// ============= AMENITIES COMPONENT =============
const amenities = [
  { name: 'Gymnasium', image: '/images/Gym.webp' },
  { name: 'Club House', image: '/images/Club House.webp' },
  { name: 'Nature Trail', image: '/images/Natural Trail.webp' },
  { name: 'Spacious Parking', image: '/images/Parking.webp' },
  { name: 'Finest Architecture', image: '/images/Architecture.webp' },
];

function Amenities() {
  return (
    <section className="py-20 bg-gradient-to-b from-white to-slate-50 relative overflow-hidden">
      <div className="absolute inset-0 overflow-hidden pointer-events-none">
        <motion.div
          animate={{ scale: [1, 1.3, 1], opacity: [0.05, 0.1, 0.05] }}
          transition={{ duration: 10, repeat: Infinity }}
          className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[800px] h-[800px] bg-gradient-to-br from-green-200 to-emerald-200 rounded-full blur-3xl"
        />
      </div>

      <div className="max-w-[1600px] mx-auto px-4 relative z-10">
        <motion.h2
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          viewport={{ once: true }}
          className="text-5xl md:text-6xl font-black text-gray-900 text-center mb-16"
        >
          AMENITIES
        </motion.h2>

        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.2 }}
          viewport={{ once: true }}
        >
          <Swiper
            modules={[Autoplay, Pagination, EffectCoverflow]}
            effect="coverflow"
            grabCursor={true}
            centeredSlides={true}
            slidesPerView="auto"
            loop={true}
            autoplay={{ delay: 3000, disableOnInteraction: false }}
            coverflowEffect={{ rotate: 20, stretch: 0, depth: 200, modifier: 1, slideShadows: true }}
            pagination={{ clickable: true, dynamicBullets: true }}
            className="amenities-swiper pb-16"
          >
            {amenities.map((amenity, index) => (
              <SwiperSlide key={index} className="!w-[90%] md:!w-[600px]">
                <motion.div
                  whileHover={{ scale: 1.02 }}
                  transition={{ duration: 0.3 }}
                  className="relative group"
                >
                  <div className="relative w-full h-[400px] md:h-[500px] rounded-3xl overflow-hidden shadow-2xl">
                    <Image src={amenity.image} alt={amenity.name} fill sizes="(max-width: 768px) 90vw, 600px" className="object-cover transition-transform duration-700 group-hover:scale-110" quality={90} loading={index < 2 ? "eager" : "lazy"} />
                    <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-transparent to-transparent" />
                    <div className="absolute inset-0 flex flex-col justify-end p-8 md:p-12">
                      <motion.div
                        initial={{ y: 20, opacity: 0 }}
                        whileInView={{ y: 0, opacity: 1 }}
                        transition={{ duration: 0.6, delay: index * 0.1 }}
                        viewport={{ once: true }}
                      >
                        <h3 className="text-3xl md:text-5xl font-bold text-white mb-4">{amenity.name}</h3>
                        <div className="w-24 h-1 bg-gradient-to-r from-green-500 to-emerald-500 rounded-full" />
                      </motion.div>
                    </div>
                    <motion.div className="absolute inset-0 bg-gradient-to-r from-transparent via-white/20 to-transparent -translate-x-full group-hover:translate-x-full transition-transform duration-1000" />
                  </div>
                  <motion.div className="absolute -inset-2 bg-gradient-to-r from-green-500/30 to-emerald-500/30 rounded-3xl blur-2xl -z-10 opacity-0 group-hover:opacity-100 transition-opacity duration-500" />
                </motion.div>
              </SwiperSlide>
            ))}
          </Swiper>
        </motion.div>
      </div>

      <style jsx global>{`
        .amenities-swiper {
          padding: 2rem 0;
        }
        .amenities-swiper .swiper-pagination {
          bottom: 0 !important;
        }
        .amenities-swiper .swiper-pagination-bullet {
          width: 12px;
          height: 12px;
          background: #10b981;
          opacity: 0.5;
          transition: all 0.3s;
        }
        .amenities-swiper .swiper-pagination-bullet-active {
          opacity: 1;
          background: linear-gradient(135deg, #10b981, #059669);
          transform: scale(1.3);
        }
        .amenities-swiper .swiper-slide {
          transition: all 0.3s ease;
        }
        .amenities-swiper .swiper-slide-active {
          z-index: 2;
        }
      `}</style>
    </section>
  );
}

// ============= EXCELLENCE COMPONENT =============
const excellenceFeatures = [
  { title: 'Earthquake Resistant', description: 'RCC framed structure with brick partitions ensures strength and stability, providing complete safety against natural calamities.', icon: Building2 },
  { title: 'Electrical Works', description: 'Concealed copper wiring with modular switches, MCB protection, and ample light and power points in every room. TV and telephone points included.', icon: Zap },
  { title: 'Windows & Doors', description: 'UPVC or aluminum glazed windows with premium wood frames and skin-molded door shutters. Balcony doors feature powder-coated aluminum glazing.', icon: DoorClosed },
  { title: 'Internal Finishes', description: 'Smooth acrylic emulsion paint on all walls for a clean, modern look that enhances light and elegance across every space.', icon: Paintbrush },
  { title: 'Hardware', description: 'High-quality hinges and fittings throughout. All main doors feature reliable mortise locks for added safety and durability.', icon: Wrench },
  { title: 'Flooring', description: 'Vitrified tiles in living and dining areas, laminated wooden flooring in bedrooms, and anti-skid ceramic tiles for balconies.', icon: LayoutGrid },
  { title: 'Built-in Cupboards', description: 'Custom-designed wooden wardrobes in bedrooms, combining aesthetic appeal with functional storage.', icon: Archive },
  { title: 'Kitchen', description: 'Modular kitchen with granite counter-top, stainless steel sink, designer tiles above the counter, and chrome-plated brass fittings with hot & cold water.', icon: UtensilsCrossed },
  { title: 'Premium Fixtures', description: 'Full-height ceramic tiling, anti-skid flooring, premium fixtures, marble-topped basin counters, and provision for geysers with hot & cold water supply.', icon: ShowerHead },
];

function Excellence() {
  return (
    <section className="py-20 md:py-28 bg-[#16221D] relative overflow-hidden">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          viewport={{ once: true }}
          className="mb-14"
        >
          <h2 className="text-3xl md:text-4xl font-bold text-white tracking-tight">
            EXCELLENCE UNDER CONSTRUCTION
          </h2>
        </motion.div>

        <div className="grid grid-cols-1 lg:grid-cols-[1fr_1.4fr] gap-10 lg:gap-14 items-start">
          <motion.div
            initial={{ opacity: 0, x: -30 }}
            whileInView={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.8 }}
            viewport={{ once: true }}
            className="relative h-[420px] lg:h-[640px] rounded-2xl overflow-hidden shadow-2xl lg:sticky lg:top-24"
          >
            <Image src="/images/FRONT-FINAL-SHOT.png" alt="Excellence Under Construction" fill sizes="(max-width: 768px) 100vw, 45vw" className="object-cover" priority quality={90} />
            <div className="absolute inset-0 bg-gradient-to-t from-black/20 to-transparent" />
          </motion.div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-x-6 gap-y-10">
            {excellenceFeatures.map((feature, index) => {
              const Icon = feature.icon;
              return (
                <motion.div
                  key={feature.title}
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.6, delay: index * 0.06 }}
                  viewport={{ once: true }}
                  className="group"
                >
                  <div className="w-11 h-11 bg-white rounded-lg flex items-center justify-center mb-4 transition-transform duration-300 group-hover:scale-105">
                    <Icon className="w-5 h-5 text-[#16221D]" strokeWidth={1.75} />
                  </div>
                  <h3 className="text-base font-semibold text-white mb-2 tracking-wide">{feature.title}</h3>
                  <p className="text-sm text-white/60 leading-relaxed">{feature.description}</p>
                </motion.div>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
}

// ============= LOCATION COMPONENT =============

function Location() {
  const handleDownloadBrochure = () => {
    const link = document.createElement('a');
    link.href = '/images/The-Wood-Kasauli-Design.pdf';
    link.download = 'The-Woods-Kasauli-Brochure.pdf';
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
  };

  return (
    <section id="location" className="py-20 bg-white relative overflow-hidden">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          viewport={{ once: true }}
          className="text-center mb-16"
        >
          <h2 className="text-4xl md:text-5xl font-black text-gray-900 mb-4">
            Connected to Convenience,
          </h2>
          <h3 className="text-3xl md:text-4xl font-bold bg-gradient-to-r from-green-600 to-emerald-600 bg-clip-text text-transparent">
            Surrounded by Nature
          </h3>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.4 }}
          viewport={{ once: true }}
          className="flex flex-col sm:flex-row gap-4 justify-center items-center"
        >
          <motion.button
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
            onClick={() => {
              const contactSection = document.getElementById('contact');
              contactSection?.scrollIntoView({ behavior: 'smooth' });
            }}
            className="w-full sm:w-auto px-8 py-4 bg-gradient-to-r from-gray-900 to-gray-800 text-white font-semibold rounded-full shadow-lg hover:shadow-xl transition-all duration-300 relative overflow-hidden group"
          >
            <span className="relative z-10">Schedule Your Site Visit Today</span>
            <motion.div className="absolute inset-0 bg-gradient-to-r from-green-600 to-emerald-600 opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
          </motion.button>

          <motion.button
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
            onClick={handleDownloadBrochure}
            className="w-full sm:w-auto px-8 py-4 bg-white text-gray-900 font-semibold rounded-full border-2 border-gray-900 hover:bg-gray-50 transition-all duration-300 shadow-md hover:shadow-lg flex items-center justify-center gap-2 group"
          >
            <svg className="w-5 h-5 group-hover:translate-y-1 transition-transform" fill="none" viewBox="0 0 24 24" stroke="currentColor">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 10v6m0 0l-3-3m3 3l3-3m2 8H7a2 2 0 01-2-2V5a2 2 0 012-2h5.586a1 1 0 01.707.293l5.414 5.414a1 1 0 01.293.707V19a2 2 0 01-2 2z" />
            </svg>
            Download Brochure
          </motion.button>
        </motion.div>
      </div>
    </section>
  );
}

// ============= FAQ COMPONENT =============
const faqs = [
  { question: 'Where is The Woods Kasauli located and how accessible is it?', answer: "Located in Village Bhalori, Shamaghat, Kasauli (Solan District, HP - 173236). It's 60-70 km from Chandigarh Airport (1.5-2 hours), 30 km from Kalka Railway Station, and just 10 km from Dharampur Heritage Railway Station." },
  { question: 'What is the villa configuration and total number of units?', answer: 'The Woods Kasauli offers only 10 exclusive 4 BHK luxury villas. Each villa spans 3 floors: Ground Floor (living, dining, kitchen, 1 bedroom), First Floor (2 bedrooms, lounge), and Second Floor (1 bedroom, gym space, open & covered terraces). Every villa includes a private lawn and covered parking for 2+ vehicles.' },
  { question: 'What are the key features and finishes included?', answer: 'Premium specifications include earthquake-resistant RCC construction, vitrified tiles in living areas, laminated wooden flooring in bedrooms, modular kitchen with granite countertops, European WC with chrome fittings, UPVC/aluminum glazed windows, and acrylic emulsion walls throughout.' },
  { question: 'What amenities are provided in the community?', answer: 'Multi-level clubhouse with gymnasium and indoor games, 24/7 CCTV security with panic alarm systems, power backup, purified water supply, rainwater harvesting, professional lighting, fire safety equipment, and beautifully landscaped common areas.' },
  { question: 'What is the price range and payment plan?', answer: 'Flexible construction-linked payment plans are available. Contact our sales team for current offers and detailed payment schedules.' },
  { question: 'Is the project legally approved, and what is the ownership type?', answer: 'Yes, The Woods Kasauli has all necessary approvals from local authorities and complies with Himachal Pradesh building regulations. The property is freehold with clear title. All documentation including sale deed, occupancy certificate, and completion certificate will be provided at possession.' },
  { question: 'Can I customize my villa, and are they furnished?', answer: 'Yes, customization options are available during the construction phase. Villas are delivered semi-furnished with a modular kitchen and wardrobes installed. Full furnishing services are available at additional cost. Contact us to discuss your requirements.' },
  { question: 'Is this suitable for permanent living or investment purposes?', answer: "Both! The Woods Kasauli is designed for year-round living with all modern amenities, making it perfect as a permanent residence, weekend retreat, or holiday home. The villas also offer excellent rental income potential during peak tourist seasons, making them a sound investment in Kasauli's growing premium property market." },
  { question: 'How can I schedule a site visit or get more information?', answer: 'Fill out the form on our website or call us at +91 79018 55951 to schedule a site visit' },
];

function FAQ() {
  const [openIndex, setOpenIndex] = useState<number | null>(null);

  return (
    <section className="py-20 bg-slate-50">
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
        <motion.h2
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          viewport={{ once: true }}
          className="text-4xl font-bold text-gray-900 text-center mb-16"
        >
          Frequently Asked Questions
        </motion.h2>

        <div className="space-y-4">
          {faqs.map((faq, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: index * 0.1 }}
              viewport={{ once: true }}
              className="bg-white rounded-xl overflow-hidden"
            >
              <button
                onClick={() => setOpenIndex(openIndex === index ? null : index)}
                className="w-full text-left p-6 flex justify-between items-center hover:bg-gray-50 transition"
              >
                <h3 className="text-lg font-semibold text-gray-900 pr-4">{faq.question}</h3>
                <span className="text-2xl text-gray-600">{openIndex === index ? '−' : '+'}</span>
              </button>
              {openIndex === index && (
                <div className="px-6 pb-6">
                  <p className="text-gray-600 leading-relaxed">{faq.answer}</p>
                </div>
              )}
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}

// ============= CONTACT COMPONENT =============
function Contact() {
  const [formData, setFormData] = useState({ name: '', email: '', phone: '', message: '', captcha: '' });
  const [error, setError] = useState('');
  const [sent, setSent] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (formData.phone.replace(/\D/g, '').length < 10) {
      setError('Please enter a valid phone number (at least 10 digits).');
      return;
    }
    if (formData.captcha.trim() !== '11') {
      setError('Please check the answer to 5 + 6.');
      return;
    }
    setError('');
    setSent(true);
    const text = `New enquiry\nName: ${formData.name}\nEmail: ${formData.email}\nPhone: ${formData.phone}\nMessage: ${formData.message || '-'}`;
    window.open(whatsappLink(text), '_blank', 'noopener,noreferrer');
  };

  const field = 'mt-1.5 w-full px-4 py-2.5 rounded-lg bg-white border border-gray-300 text-base font-normal text-gray-900 placeholder-gray-400 focus:outline-none focus:border-emerald-700 focus:ring-4 focus:ring-emerald-700/15 transition';
  const label = 'block text-xs font-semibold uppercase tracking-wider text-gray-500';
  const update = (key: keyof typeof formData) => (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    setFormData({ ...formData, [key]: e.target.value });
    setError('');
    setSent(false);
  };

  return (
    <section id="contact" className="scroll-mt-24 relative py-16 px-4 sm:px-6">
      <Image src="/images/Wide-Shot.jpeg" alt="" fill sizes="100vw" className="object-cover" />
      <div className="absolute inset-0 bg-gradient-to-r from-[#062b21]/95 via-[#062b21]/85 to-[#062b21]/60" />

      <div className="relative max-w-6xl mx-auto grid lg:grid-cols-2 gap-10 lg:gap-16 items-center">
        <div className="text-white">
          <p className="text-amber-300 text-sm font-semibold uppercase tracking-[0.25em] mb-4">Enquire now</p>
          <h2 className="text-3xl md:text-5xl font-bold leading-tight mb-5">Want to own a Villa in the Heart of Kasauli?</h2>
          <p className="text-white/75 text-lg mb-8">Share your details and send us your enquiry. You can also call us directly.</p>
          <div className="space-y-4">
            <a href={`tel:+${PHONE}`} className="flex items-center gap-4 hover:text-amber-300 transition">
              <span className="w-10 h-10 shrink-0 rounded-full bg-white/10 flex items-center justify-center"><FaPhone /></span> +91 79018 55951
            </a>
            <a href="mailto:info.thewoodskasauli@gmail.com" className="flex items-center gap-4 break-all hover:text-amber-300 transition">
              <span className="w-10 h-10 shrink-0 rounded-full bg-white/10 flex items-center justify-center"><FaEnvelope /></span> info.thewoodskasauli@gmail.com
            </a>
          </div>
        </div>

        <motion.form
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          viewport={{ once: true }}
          onSubmit={handleSubmit}
          className="bg-white rounded-2xl shadow-2xl p-6 sm:p-8 grid grid-cols-1 sm:grid-cols-2 gap-4"
        >
          <label className={label}>Name
            <input type="text" autoComplete="name" placeholder="Your name" className={field} value={formData.name} onChange={update('name')} required />
          </label>
          <label className={label}>Phone
            <input type="tel" autoComplete="tel" placeholder="+91 98765 43210" className={field} value={formData.phone} onChange={update('phone')} required />
          </label>
          <label className={label}>Email
            <input type="email" autoComplete="email" placeholder="you@example.com" className={field} value={formData.email} onChange={update('email')} required />
          </label>
          <label className={label}>What is 5 + 6?
            <input type="text" inputMode="numeric" placeholder="Answer" className={field} value={formData.captcha} onChange={update('captcha')} required />
          </label>
          <label className={`${label} sm:col-span-2`}>Message
            <textarea rows={3} placeholder="Tell us what you are looking for" className={`${field} resize-none`} value={formData.message} onChange={update('message')} />
          </label>
          {error && <p role="alert" className="sm:col-span-2 text-sm text-red-600">{error}</p>}
          {sent && <p role="status" className="sm:col-span-2 text-sm text-emerald-700">Press Send in WhatsApp to complete your enquiry.</p>}
          <button type="submit" className="sm:col-span-2 flex items-center justify-center gap-3 bg-emerald-800 text-white px-8 py-3.5 rounded-lg font-semibold hover:bg-emerald-900 transition">
            <FaWhatsapp className="text-xl" /> Send enquiry on WhatsApp
          </button>
        </motion.form>
      </div>
    </section>
  );
}

// ============= FOOTER COMPONENT =============
function Footer() {
  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <footer className="bg-gray-900 text-white py-16">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-12 mb-12">
          <div>
            <FaEnvelope className="text-3xl mb-4" />
            <h3 className="text-xl font-semibold mb-2">Email</h3>
            <a href="https://mail.google.com/mail/?view=cm&fs=1&to=info.thewoodskasauli@gmail.com" target="_blank" rel="noopener noreferrer" className="text-gray-400 hover:text-white transition">
              info.thewoodskasauli@gmail.com
            </a>
          </div>

          <div>
            <FaMapMarkerAlt className="text-3xl mb-4" />
            <h3 className="text-xl font-semibold mb-2">Address</h3>
            <p className="text-gray-400">
              The Woods Kasauli, Village Bhalori, Shamaghat, P.O. Kuthar,
              Tehsil Kasauli, Distt. Solan (H.P.) 173236
            </p>
          </div>

          <div>
            <FaPhone className="text-3xl mb-4" />
            <h3 className="text-xl font-semibold mb-2">Phone</h3>
            <a href="tel:+917901855951" className="text-gray-400 hover:text-white transition">
              +91 79018 55951
            </a>
          </div>
        </div>

        <div className="border-t border-gray-800 pt-8 flex flex-col md:flex-row justify-between items-center">
          <p className="text-gray-400 text-sm mb-4 md:mb-0">
            © {new Date().getFullYear()} THE WOODS KASAULI – Luxury 4 BHK Lifestyle VIllas Amidst the Pines. All rights reserved.
          </p>
          <div className="flex items-center gap-6">
            <Link href="/privacy-policy" className="text-gray-400 hover:text-white transition text-sm">
              Privacy Policy
            </Link>
            <button onClick={scrollToTop} className="text-gray-400 hover:text-white transition text-sm flex items-center gap-2">
              Back Top ↑
            </button>
          </div>
        </div>
      </div>
    </footer>
  );
}