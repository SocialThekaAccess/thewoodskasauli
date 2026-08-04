'use client';

import { motion } from 'framer-motion';
import Image from 'next/image';
import { Swiper, SwiperSlide } from 'swiper/react';
import { Autoplay, Pagination, EffectCoverflow } from 'swiper/modules';
import 'swiper/css';
import 'swiper/css/pagination';
import 'swiper/css/effect-coverflow';

const amenities = [
  { name: 'Gymnasium', image: '/images/Gym.webp' },
  { name: 'Club House', image: '/images/Club House.webp' },
  { name: 'Nature Trail', image: '/images/Natural Trail.webp' },
  { name: 'Spacious Parking', image: '/images/Parking.webp' },
  { name: 'Finest Architecture', image: '/images/Architecture.webp' },
];

export default function Amenities() {
  return (
    <section className="py-20 bg-gradient-to-b from-white to-slate-50 relative overflow-hidden">
      {/* Background Elements */}
      <div className="absolute inset-0 overflow-hidden pointer-events-none">
        <motion.div
          animate={{
            scale: [1, 1.3, 1],
            opacity: [0.05, 0.1, 0.05],
          }}
          transition={{ duration: 10, repeat: Infinity }}
          className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[800px] h-[800px] bg-gradient-to-br from-green-200 to-emerald-200 rounded-full blur-3xl"
        />
      </div>

      <div className="max-w-[1600px] mx-auto px-4 relative z-10">
        {/* Header */}
        <motion.h2
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          viewport={{ once: true }}
          className="text-5xl md:text-6xl font-black text-gray-900 text-center mb-16"
        >
          AMENITIES
        </motion.h2>

        {/* Full Width Slider */}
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
            autoplay={{
              delay: 3000,
              disableOnInteraction: false,
            }}
            coverflowEffect={{
              rotate: 20,
              stretch: 0,
              depth: 200,
              modifier: 1,
              slideShadows: true,
            }}
            pagination={{
              clickable: true,
              dynamicBullets: true,
            }}
            className="amenities-swiper pb-16"
          >
            {amenities.map((amenity, index) => (
              <SwiperSlide key={index} className="!w-[90%] md:!w-[600px]">
                <motion.div
                  whileHover={{ scale: 1.02 }}
                  transition={{ duration: 0.3 }}
                  className="relative group"
                >
                  {/* Card Container */}
                  <div className="relative w-full h-[400px] md:h-[500px] rounded-3xl overflow-hidden shadow-2xl">
                    {/* Image */}
                    <Image
                      src={amenity.image}
                      alt={amenity.name}
                      fill
                      sizes="(max-width: 768px) 90vw, 600px"
                      className="object-cover transition-transform duration-700 group-hover:scale-110"
                    />
                    
                    {/* Gradient Overlay */}
                    <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-transparent to-transparent" />
                    
                    {/* Content */}
                    <div className="absolute inset-0 flex flex-col justify-end p-8 md:p-12">
                      <motion.div
                        initial={{ y: 20, opacity: 0 }}
                        whileInView={{ y: 0, opacity: 1 }}
                        transition={{ duration: 0.6, delay: index * 0.1 }}
                        viewport={{ once: true }}
                      >
                        <h3 className="text-3xl md:text-5xl font-bold text-white mb-4">
                          {amenity.name}
                        </h3>
                        <div className="w-24 h-1 bg-gradient-to-r from-green-500 to-emerald-500 rounded-full" />
                      </motion.div>
                    </div>

                    {/* Shine Effect on Hover */}
                    <motion.div
                      className="absolute inset-0 bg-gradient-to-r from-transparent via-white/20 to-transparent -translate-x-full group-hover:translate-x-full transition-transform duration-1000"
                    />
                  </div>

                  {/* Glow Effect */}
                  <motion.div
                    className="absolute -inset-2 bg-gradient-to-r from-green-500/30 to-emerald-500/30 rounded-3xl blur-2xl -z-10 opacity-0 group-hover:opacity-100 transition-opacity duration-500"
                  />
                </motion.div>
              </SwiperSlide>
            ))}
          </Swiper>
        </motion.div>
      </div>

      {/* Custom Styles */}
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
