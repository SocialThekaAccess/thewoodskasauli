'use client';

import { motion } from 'framer-motion';
import Image from 'next/image';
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
} from 'lucide-react';

const features = [
  {
    title: 'Earthquake Resistant',
    description:
      'RCC framed structure with brick partitions ensures strength and stability, providing complete safety against natural calamities.',
    icon: Building2,
  },
  {
    title: 'Electrical Works',
    description:
      'Concealed copper wiring with modular switches, MCB protection, and ample light and power points in every room. TV and telephone points included.',
    icon: Zap,
  },
  {
    title: 'Windows & Doors',
    description:
      'UPVC or aluminum glazed windows with premium wood frames and skin-molded door shutters. Balcony doors feature powder-coated aluminum glazing.',
    icon: DoorClosed,
  },
  {
    title: 'Internal Finishes',
    description:
      'Smooth acrylic emulsion paint on all walls for a clean, modern look that enhances light and elegance across every space.',
    icon: Paintbrush,
  },
  {
    title: 'Hardware',
    description:
      'High-quality hinges and fittings throughout. All main doors feature reliable mortise locks for added safety and durability.',
    icon: Wrench,
  },
  {
    title: 'Flooring',
    description:
      'Vitrified tiles in living and dining areas, laminated wooden flooring in bedrooms, and anti-skid ceramic tiles for balconies.',
    icon: LayoutGrid,
  },
  {
    title: 'Built-in Cupboards',
    description:
      'Custom-designed wooden wardrobes in bedrooms, combining aesthetic appeal with functional storage.',
    icon: Archive,
  },
  {
    title: 'Kitchen',
    description:
      'Modular kitchen with granite counter-top, stainless steel sink, designer tiles above the counter, and chrome-plated brass fittings with hot & cold water.',
    icon: UtensilsCrossed,
  },
  {
    title: 'Premium Fixtures',
    description:
      'Full-height ceramic tiling, anti-skid flooring, premium fixtures, marble-topped basin counters, and provision for geysers with hot & cold water supply.',
    icon: ShowerHead,
  },
];

export default function Excellence() {
  return (
    <section className="py-20 md:py-28 bg-[#16221D] relative overflow-hidden">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        {/* Header */}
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

        {/* Content Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-[1fr_1.4fr] gap-10 lg:gap-14 items-start">
          {/* Left Side - Image */}
          <motion.div
            initial={{ opacity: 0, x: -30 }}
            whileInView={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.8 }}
            viewport={{ once: true }}
            className="relative h-[420px] lg:h-[640px] rounded-2xl overflow-hidden shadow-2xl lg:sticky lg:top-24"
          >
            <Image
              src="/images/FRONT-FINAL-SHOT.png"
              alt="Excellence Under Construction"
              fill
              sizes="(max-width: 768px) 100vw, 45vw"
              className="object-cover"
              priority
            />
            <div className="absolute inset-0 bg-gradient-to-t from-black/20 to-transparent" />
          </motion.div>

          {/* Right Side - Features Grid */}
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-x-6 gap-y-10">
            {features.map((feature, index) => {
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
                  {/* Icon */}
                  <div className="w-11 h-11 bg-white rounded-lg flex items-center justify-center mb-4 transition-transform duration-300 group-hover:scale-105">
                    <Icon className="w-5 h-5 text-[#16221D]" strokeWidth={1.75} />
                  </div>

                  {/* Title */}
                  <h3 className="text-base font-semibold text-white mb-2 tracking-wide">
                    {feature.title}
                  </h3>

                  {/* Description */}
                  <p className="text-sm text-white/60 leading-relaxed">
                    {feature.description}
                  </p>
                </motion.div>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
}