'use client';

import { useEffect, useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import Image from 'next/image';
import Link from 'next/link';
import Navbar from '@/app/components/Navbar';
import Footer from '@/app/components/Footer';
import Contact from '@/app/components/Contact';

const villaTypes = [
  {
    bhk: '2 BHK',
    title: '2 BHK Luxury Villas',
    tag: 'Ideal Holiday Home',
    description: 'Perfect for couples, small families, and holiday homes.',
    highlights: [
      'Spacious Living & Dining Area',
      'Modern Kitchen',
      'Premium Bedrooms',
      'Scenic Balconies',
      'Private Parking',
      'Beautiful Natural Surroundings',
    ],
    image: '/images/Villas-1.jpeg',
  },
  {
    bhk: '4 BHK',
    title: '4 BHK Luxury Villas',
    tag: 'Family Living',
    description: 'Designed for larger families with generous living spaces.',
    highlights: [
      'Four Spacious Bedrooms',
      'Premium Interior Finishes',
      'Large Living & Family Areas',
      'Modern Kitchen',
      'Private Outdoor Spaces',
      'Panoramic Hill Views',
    ],
    image: '/images/Villas-2.jpeg',
  },
  {
    bhk: '5 BHK',
    title: '5 BHK Luxury Villas',
    tag: 'Signature Residence',
    description: 'Exclusive residences redefining upscale mountain living.',
    highlights: [
      'Five Premium Bedrooms',
      'Luxury Living Spaces',
      'Designer Interiors',
      'Large Balconies & Terraces',
      'Premium Specifications',
      'Stunning Valley Views',
    ],
    image: '/images/Villas-3.jpeg',
  },
];

type Villa = (typeof villaTypes)[number];

export default function VillasPage() {
  const [preview, setPreview] = useState<Villa | null>(null);

  // Set page metadata for SEO
  useEffect(() => {
    document.title = 'Luxury Villas in Kasauli | The Woods Kasauli - 2, 4 & 5 BHK';
  }, []);

  // Popup khula ho to Escape se band ho aur peeche ka page scroll na kare
  useEffect(() => {
    if (!preview) return;
    const onKey = (e: KeyboardEvent) => e.key === 'Escape' && setPreview(null);
    const oldOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    window.addEventListener('keydown', onKey);
    return () => {
      document.body.style.overflow = oldOverflow;
      window.removeEventListener('keydown', onKey);
    };
  }, [preview]);

  const amenities = [
    'RERA Approved Project',
    'Landscaped Green Spaces',
    'Secure Gated Community',
    '24×7 Security',
    'Dedicated Parking',
    'Walking Trails',
    "Children's Play Area",
    'Modern Infrastructure',
    'Peaceful Hill Environment',
    'Excellent Connectivity',
    'Premium Construction Quality',
  ];

  const reasons = [
    'RERA Approved - Safe & Legally Compliant',
    'Prime location in Kasauli',
    'Exclusive collection of luxury villas',
    'Premium construction quality',
    'Spacious layouts with modern architecture',
    'Peaceful and pollution-free surroundings',
    'Excellent investment opportunity',
    'Scenic mountain and valley views',
    'Perfect for holiday homes and permanent living',
    'Well-planned community with premium amenities',
  ];

  const faqs = [
    {
      question: 'Which villa configurations are available at The Woods Kasauli?',
      answer: 'We offer beautifully designed 2 BHK, 4 BHK, and 5 BHK luxury villas to suit different lifestyle needs.',
    },
    {
      question: 'Are the villas suitable for holiday homes?',
      answer: 'Yes. Our villas are ideal for holiday homes, weekend retreats, retirement living, and permanent residences.',
    },
    {
      question: 'What amenities are available?',
      answer: 'Residents enjoy landscaped gardens, secure gated living, parking, modern infrastructure, walking areas, and a peaceful natural environment.',
    },
    {
      question: 'Why invest in villas in Kasauli?',
      answer: 'Kasauli is one of the most preferred hill destinations in North India, known for its pleasant climate, scenic beauty, and growing demand for premium residential properties.',
    },
  ];

  return (
    <>
      <Navbar />
      <main className="bg-white">
        {/* Hero Section */}
        <section className="relative min-h-[70vh] flex items-center justify-center bg-gradient-to-br from-emerald-900 via-emerald-800 to-emerald-950 overflow-hidden">
          <div className="absolute inset-0">
            <Image
              src="/images/VIllas-HIgh-Render.webp"
              alt="Luxury Villas in Kasauli"
              fill
              className="object-cover opacity-30"
              priority
            />
            <div className="absolute inset-0 bg-gradient-to-b from-black/50 via-black/30 to-black/70" />
          </div>

          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center relative z-10 py-20">
            <motion.h1
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8 }}
              className="text-5xl sm:text-6xl lg:text-7xl font-bold text-white mb-6 leading-tight"
            >
              Luxury Villas in Kasauli
            </motion.h1>

            <motion.p
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8, delay: 0.2 }}
              className="text-xl sm:text-2xl lg:text-3xl text-emerald-100 mb-4 max-w-4xl mx-auto"
            >
              Experience Premium Living at The Woods Kasauli
            </motion.p>

            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8, delay: 0.3 }}
              className="flex items-center justify-center gap-3 mb-8"
            >
              <span className="inline-flex items-center px-6 py-3 bg-white text-emerald-900 font-bold rounded-full shadow-lg">
                <svg className="w-5 h-5 mr-2" fill="currentColor" viewBox="0 0 20 20">
                  <path fillRule="evenodd" d="M6.267 3.455a3.066 3.066 0 001.745-.723 3.066 3.066 0 013.976 0 3.066 3.066 0 001.745.723 3.066 3.066 0 012.812 2.812c.051.643.304 1.254.723 1.745a3.066 3.066 0 010 3.976 3.066 3.066 0 00-.723 1.745 3.066 3.066 0 01-2.812 2.812 3.066 3.066 0 00-1.745.723 3.066 3.066 0 01-3.976 0 3.066 3.066 0 00-1.745-.723 3.066 3.066 0 01-2.812-2.812 3.066 3.066 0 00-.723-1.745 3.066 3.066 0 010-3.976 3.066 3.066 0 00.723-1.745 3.066 3.066 0 012.812-2.812zm7.44 5.252a1 1 0 00-1.414-1.414L9 10.586 7.707 9.293a1 1 0 00-1.414 1.414l2 2a1 1 0 001.414 0l4-4z" clipRule="evenodd" />
                </svg>
                RERA APPROVED
              </span>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8, delay: 0.4 }}
            >
              <button
                onClick={() => {
                  document.getElementById('contact')?.scrollIntoView({ behavior: 'smooth' });
                }}
                className="inline-flex items-center px-8 py-4 bg-white text-emerald-900 font-semibold rounded-full hover:bg-emerald-50 transition-all duration-300 shadow-lg hover:shadow-xl group"
              >
                Explore Villas
                <svg
                  className="w-5 h-5 ml-2 group-hover:translate-x-1 transition-transform"
                  fill="none"
                  viewBox="0 0 24 24"
                  stroke="currentColor"
                >
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17 8l4 4m0 0l-4 4m4-4H3" />
                </svg>
              </button>
            </motion.div>
          </div>
        </section>

        {/* Introduction */}
        <section className="py-20 bg-gradient-to-b from-white to-slate-50">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <motion.div
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8 }}
              viewport={{ once: true }}
              className="max-w-4xl mx-auto text-center mb-16"
            >
              <p className="text-lg sm:text-xl text-gray-700 leading-relaxed mb-6">
                Nestled amidst the serene hills of Kasauli, The Woods Kasauli presents an exclusive collection of{' '}
                <span className="font-semibold text-emerald-800">2 BHK, 4 BHK, and 5 BHK luxury villas</span> designed
                for those who appreciate elegance, comfort, and nature. Whether you're looking for a peaceful holiday
                retreat, a permanent residence, or a high-value investment, our thoughtfully crafted villas offer the
                perfect blend of modern architecture and the timeless beauty of the Himalayas.
              </p>

              <p className="text-lg sm:text-xl text-gray-700 leading-relaxed">
                Surrounded by lush greenery, fresh mountain air, and breathtaking valley views, The Woods Kasauli is
                where luxury meets tranquility. Every villa is designed to provide spacious interiors, abundant natural
                light, premium finishes, and a lifestyle that reflects sophistication.
              </p>
            </motion.div>

            {/* Feature Image */}
            <motion.div
              initial={{ opacity: 0, scale: 0.95 }}
              whileInView={{ opacity: 1, scale: 1 }}
              transition={{ duration: 0.8 }}
              viewport={{ once: true }}
              className="relative h-[500px] rounded-3xl overflow-hidden shadow-2xl"
            >
              <Image
                src="/images/Landscape-Image-Villas-Low-Res.webp"
                alt="The Woods Kasauli Villas"
                fill
                className="object-cover"
                quality={90}
                priority
              />
            </motion.div>
          </div>
        </section>

        {/* Villa Types */}
        <section className="py-20 bg-white">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <motion.div
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8 }}
              viewport={{ once: true }}
              className="text-center mb-16"
            >
              <h2 className="text-4xl sm:text-5xl font-bold text-gray-900 mb-4">
                Discover Luxury Villas in Kasauli
              </h2>
              <p className="text-xl text-gray-600 max-w-3xl mx-auto">
                The Woods Kasauli offers a premium selection of luxury villas tailored to suit different family sizes
                and lifestyle preferences.
              </p>
            </motion.div>

            <div className="space-y-12">
              {villaTypes.map((villa, index) => (
                <motion.article
                  key={villa.bhk}
                  initial={{ opacity: 0, y: 40 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.7 }}
                  viewport={{ once: true }}
                  className={`flex flex-col overflow-hidden rounded-3xl border border-emerald-100 bg-white shadow-xl transition-shadow duration-500 hover:shadow-2xl ${
                    index % 2 === 0 ? 'lg:flex-row' : 'lg:flex-row-reverse'
                  }`}
                >
                  {/* Image */}
                  <button
                    type="button"
                    onClick={() => setPreview(villa)}
                    aria-label={`${villa.title} ki photo badi karke dekhein`}
                    className="group relative min-h-[320px] w-full cursor-zoom-in overflow-hidden lg:min-h-[520px] lg:w-1/2"
                  >
                    <Image
                      src={villa.image}
                      alt={villa.title}
                      fill
                      sizes="(min-width: 1024px) 50vw, 100vw"
                      className="object-cover transition-transform duration-700 group-hover:scale-105"
                      quality={90}
                      priority={index === 0}
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-transparent to-transparent" />
                    <span className="absolute left-5 top-5 rounded-full bg-white/95 px-4 py-2 text-sm font-semibold text-emerald-900 shadow">
                      {villa.tag}
                    </span>
                    <span className="absolute right-5 top-5 rounded-full bg-emerald-600 px-4 py-2 text-xs font-bold text-white shadow-lg">
                      RERA APPROVED
                    </span>
                    <span className="absolute bottom-5 left-5 text-4xl font-bold text-white drop-shadow">
                      {villa.bhk}
                    </span>
                    <span className="absolute bottom-5 right-5 rounded-full border border-white/60 bg-black/30 px-4 py-2 text-sm font-medium text-white backdrop-blur-sm">
                      View Photo
                    </span>
                  </button>

                  {/* Content */}
                  <div className="flex w-full flex-col justify-center p-6 sm:p-10 lg:w-1/2">
                    <p className="mb-2 text-sm font-semibold uppercase tracking-widest text-emerald-600">
                      The Woods Kasauli
                    </p>
                    <h3 className="mb-3 text-3xl font-bold text-gray-900 sm:text-4xl">{villa.title}</h3>
                    <p className="mb-6 text-lg text-gray-600">{villa.description}</p>

                    <ul className="mb-8 grid grid-cols-1 gap-3 border-y border-emerald-100 py-6 sm:grid-cols-2">
                      {villa.highlights.map((highlight) => (
                        <li key={highlight} className="flex items-start gap-2 text-gray-700">
                          <span aria-hidden="true" className="font-bold text-emerald-600">✓</span>
                          {highlight}
                        </li>
                      ))}
                    </ul>

                    <div className="flex flex-col gap-3 sm:flex-row">
                      <a
                        href="https://wa.me/917901855951?text=Hi,%20I%20am%20interested%20in%20booking%20a%20villa%20at%20The%20Woods%20Kasauli.%20Please%20share%20more%20details."
                        target="_blank"
                        rel="noopener noreferrer"
                        className="rounded-full bg-emerald-900 px-7 py-4 text-center font-semibold text-white shadow-lg transition-colors hover:bg-emerald-700"
                      >
                        Contact for Bookings →
                      </a>
                      <a
                        href="tel:+917901855951"
                        className="rounded-full border-2 border-emerald-900 px-7 py-4 text-center font-semibold text-emerald-900 transition-colors hover:bg-emerald-50"
                      >
                        Schedule a Visit
                      </a>
                    </div>
                  </div>
                </motion.article>
              ))}
            </div>

          </div>
        </section>

        {/* Premium Amenities */}
        <section className="py-20 bg-gradient-to-b from-slate-50 to-white">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <motion.div
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8 }}
              viewport={{ once: true }}
              className="text-center mb-16"
            >
              <h2 className="text-4xl sm:text-5xl font-bold text-gray-900 mb-4">Premium Amenities</h2>
              <p className="text-xl text-gray-600 max-w-3xl mx-auto">
                At The Woods Kasauli, every amenity is thoughtfully designed to enhance your lifestyle.
              </p>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8 }}
              viewport={{ once: true }}
              className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6"
            >
              {amenities.map((amenity, index) => (
                <motion.div
                  key={index}
                  initial={{ opacity: 0, scale: 0.9 }}
                  whileInView={{ opacity: 1, scale: 1 }}
                  transition={{ duration: 0.5, delay: index * 0.05 }}
                  viewport={{ once: true }}
                  className="bg-white rounded-xl p-6 shadow-lg hover:shadow-xl transition-all duration-300 border border-emerald-100"
                >
                  <div className="flex items-center">
                    <div className="w-10 h-10 bg-emerald-100 rounded-full flex items-center justify-center mr-4 flex-shrink-0">
                      <svg
                        className="w-5 h-5 text-emerald-600"
                        fill="currentColor"
                        viewBox="0 0 20 20"
                      >
                        <path
                          fillRule="evenodd"
                          d="M16.707 5.293a1 1 0 010 1.414l-8 8a1 1 0 01-1.414 0l-4-4a1 1 0 011.414-1.414L8 12.586l7.293-7.293a1 1 0 011.414 0z"
                          clipRule="evenodd"
                        />
                      </svg>
                    </div>
                    <p className="text-gray-800 font-medium">{amenity}</p>
                  </div>
                </motion.div>
              ))}
            </motion.div>
          </div>
        </section>

        {/* Why Choose Us */}
        <section className="py-20 bg-emerald-900 text-white relative overflow-hidden">
          <div className="absolute inset-0 opacity-10">
            <div
              className="absolute inset-0"
              style={{
                backgroundImage: `radial-gradient(circle at 2px 2px, white 1px, transparent 0)`,
                backgroundSize: '40px 40px',
              }}
            />
          </div>

          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
            <motion.div
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8 }}
              viewport={{ once: true }}
              className="text-center mb-16"
            >
              <h2 className="text-4xl sm:text-5xl font-bold mb-4">Why Choose The Woods Kasauli?</h2>
              <p className="text-xl text-emerald-100 max-w-3xl mx-auto">
                The Woods Kasauli is more than just a residential project—it's a lifestyle destination where nature and
                luxury coexist beautifully.
              </p>
            </motion.div>

            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
              {reasons.map((reason, index) => (
                <motion.div
                  key={index}
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.5, delay: index * 0.05 }}
                  viewport={{ once: true }}
                  className="flex items-start bg-white/10 backdrop-blur-sm rounded-xl p-6 hover:bg-white/20 transition-all duration-300"
                >
                  <div className="w-8 h-8 bg-emerald-500 rounded-full flex items-center justify-center mr-4 flex-shrink-0">
                    <svg className="w-4 h-4 text-white" fill="currentColor" viewBox="0 0 20 20">
                      <path
                        fillRule="evenodd"
                        d="M16.707 5.293a1 1 0 010 1.414l-8 8a1 1 0 01-1.414 0l-4-4a1 1 0 011.414-1.414L8 12.586l7.293-7.293a1 1 0 011.414 0z"
                        clipRule="evenodd"
                      />
                    </svg>
                  </div>
                  <p className="text-emerald-50">{reason}</p>
                </motion.div>
              ))}
            </div>
          </div>
        </section>

        {/* Location Advantage */}
        <section className="py-20 bg-white">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
              <motion.div
                initial={{ opacity: 0, x: -50 }}
                whileInView={{ opacity: 1, x: 0 }}
                transition={{ duration: 0.8 }}
                viewport={{ once: true }}
              >
                <h2 className="text-4xl sm:text-5xl font-bold text-gray-900 mb-6">Location Advantage</h2>
                <p className="text-lg text-gray-700 leading-relaxed mb-6">
                  Located in the beautiful hills of Kasauli, The Woods Kasauli offers easy access to major destinations
                  while maintaining complete peace and privacy. Enjoy cool weather throughout the year, lush green
                  surroundings, and spectacular Himalayan landscapes.
                </p>
                <p className="text-lg text-gray-700 leading-relaxed">
                  Whether you're looking for a weekend retreat or a permanent luxury residence, Kasauli remains one of
                  North India's most desirable hill destinations.
                </p>
              </motion.div>

              <motion.div
                initial={{ opacity: 0, x: 50 }}
                whileInView={{ opacity: 1, x: 0 }}
                transition={{ duration: 0.8 }}
                viewport={{ once: true }}
                className="relative h-[500px] rounded-2xl overflow-hidden shadow-2xl"
              >
                <Image
                  src="/images/Wide-Shot.jpeg"
                  alt="Kasauli Location"
                  fill
                  className="object-cover"
                  quality={90}
                />
              </motion.div>
            </div>
          </div>
        </section>

        {/* Investment Section */}
        <section className="py-20 bg-gradient-to-br from-emerald-50 to-emerald-100">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <motion.div
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8 }}
              viewport={{ once: true }}
              className="text-center max-w-4xl mx-auto"
            >
              <h2 className="text-4xl sm:text-5xl font-bold text-gray-900 mb-6">
                Invest in Luxury Villas in Kasauli
              </h2>
              <div className="flex items-center justify-center gap-2 mb-6">
                <svg className="w-6 h-6 text-emerald-600" fill="currentColor" viewBox="0 0 20 20">
                  <path fillRule="evenodd" d="M6.267 3.455a3.066 3.066 0 001.745-.723 3.066 3.066 0 013.976 0 3.066 3.066 0 001.745.723 3.066 3.066 0 012.812 2.812c.051.643.304 1.254.723 1.745a3.066 3.066 0 010 3.976 3.066 3.066 0 00-.723 1.745 3.066 3.066 0 01-2.812 2.812 3.066 3.066 0 00-1.745.723 3.066 3.066 0 01-3.976 0 3.066 3.066 0 00-1.745-.723 3.066 3.066 0 01-2.812-2.812 3.066 3.066 0 00-.723-1.745 3.066 3.066 0 010-3.976 3.066 3.066 0 00.723-1.745 3.066 3.066 0 012.812-2.812zm7.44 5.252a1 1 0 00-1.414-1.414L9 10.586 7.707 9.293a1 1 0 00-1.414 1.414l2 2a1 1 0 001.414 0l4-4z" clipRule="evenodd" />
                </svg>
                <span className="text-2xl font-bold text-emerald-900">RERA APPROVED PROJECT</span>
              </div>
              <p className="text-xl text-gray-700 leading-relaxed mb-8">
                Owning a villa at The Woods Kasauli is more than purchasing a property—it's investing in a premium
                lifestyle. With the increasing demand for luxury homes in Kasauli, these villas offer excellent
                long-term value, making them an ideal choice for homeowners and investors alike.
              </p>
              <a
                href="tel:+917901855951"
                className="inline-flex items-center px-8 py-4 bg-emerald-900 text-white font-semibold rounded-full hover:bg-emerald-800 transition-all duration-300 shadow-lg hover:shadow-xl group"
              >
                Schedule a Visit
                <svg
                  className="w-5 h-5 ml-2 group-hover:translate-x-1 transition-transform"
                  fill="none"
                  viewBox="0 0 24 24"
                  stroke="currentColor"
                >
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17 8l4 4m0 0l-4 4m4-4H3" />
                </svg>
              </a>
            </motion.div>
          </div>
        </section>

        {/* FAQs */}
        <section className="py-20 bg-white">
          <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
            <motion.div
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8 }}
              viewport={{ once: true }}
              className="text-center mb-16"
            >
              <h2 className="text-4xl sm:text-5xl font-bold text-gray-900 mb-4">Frequently Asked Questions</h2>
            </motion.div>

            <div className="space-y-6">
              {faqs.map((faq, index) => (
                <motion.div
                  key={index}
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.5, delay: index * 0.1 }}
                  viewport={{ once: true }}
                  className="bg-slate-50 rounded-2xl p-6 hover:shadow-lg transition-all duration-300"
                >
                  <h3 className="text-xl font-bold text-gray-900 mb-3">{faq.question}</h3>
                  <p className="text-gray-700 leading-relaxed">{faq.answer}</p>
                </motion.div>
              ))}
            </div>
          </div>
        </section>

        {/* Contact Section */}
        <div id="contact" className="scroll-mt-24">
          <Contact />
        </div>
      </main>
      <Footer />

      {/* Photo popup */}
      <AnimatePresence>
        {preview && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={() => setPreview(null)}
            role="dialog"
            aria-modal="true"
            aria-label={preview.title}
            className="fixed inset-0 z-[100] flex flex-col items-center justify-center bg-black/90 p-4"
          >
            <button
              type="button"
              autoFocus
              onClick={() => setPreview(null)}
              className="absolute right-5 top-5 rounded-full bg-white px-4 py-2 font-semibold text-gray-900"
            >
              ✕ Close
            </button>
            <div className="relative h-[70vh] w-full max-w-6xl">
              <Image src={preview.image} alt={preview.title} fill sizes="100vw" className="object-contain" quality={95} priority />
            </div>
            <p className="mt-4 text-center text-xl font-semibold text-white">{preview.title}</p>
            <a
              href="https://wa.me/917901855951?text=Hi,%20I%20am%20interested%20in%20The%20Woods%20Kasauli%20villas.%20Please%20share%20pricing%20and%20availability."
              target="_blank"
              rel="noopener noreferrer"
              onClick={() => setPreview(null)}
              className="mt-4 rounded-full bg-emerald-600 px-7 py-3 font-semibold text-white hover:bg-emerald-500"
            >
              Contact for Bookings
            </a>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}