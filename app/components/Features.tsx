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
          <button className="bg-gray-900 text-white px-8 py-3 rounded-full hover:bg-gray-800 transition">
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
