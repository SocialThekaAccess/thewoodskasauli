'use client';

import { motion } from 'framer-motion';
import Image from 'next/image';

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

export default function Features() {
  return (
    <section className="py-20 bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-12 mb-16">
          {features.map((feature, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: index * 0.2 }}
              viewport={{ once: true }}
              className="text-center"
            >
              <h3 className="text-2xl font-bold text-gray-900 mb-4">{feature.title}</h3>
              <p className="text-gray-600 leading-relaxed">{feature.description}</p>
            </motion.div>
          ))}
        </div>

        <div className="flex justify-center mb-16">
          <button 
            onClick={() => {
              window.location.href = 'tel:+917901855951';
            }}
            className="bg-gray-900 text-white px-8 py-3 rounded-full hover:bg-gray-800 transition flex items-center gap-2"
          >
            <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 20 20">
              <path d="M2 3a1 1 0 011-1h2.153a1 1 0 01.986.836l.74 4.435a1 1 0 01-.54 1.06l-1.548.773a11.037 11.037 0 006.105 6.105l.774-1.548a1 1 0 011.059-.54l4.435.74a1 1 0 01.836.986V17a1 1 0 01-1 1h-2C7.82 18 2 12.18 2 5V3z" />
            </svg>
            Book A Call
          </button>
        </div>

        <div className="relative w-full h-[600px] rounded-2xl overflow-hidden">
          <Image
            src="/images/The-Woods-Kasauli-Image-02.webp"
            alt="The Woods Kasauli"
            fill
            className="object-cover"
          />
        </div>
      </div>
    </section>
  );
}
