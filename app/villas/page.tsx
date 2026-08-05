'use client';

import { motion } from 'framer-motion';
import Image from 'next/image';
import Link from 'next/link';
import Navbar from '../components/Navbar';
import Footer from '../components/Footer';
import Contact from '../components/Contact';

export default function VillasPage() {
  const villaTypes = [
    {
      title: '2 BHK Luxury Villas',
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
      title: '4 BHK Luxury Villas',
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
      title: '5 BHK Luxury Villas',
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

  const amenities = [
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
              className="text-xl sm:text-2xl lg:text-3xl text-emerald-100 mb-8 max-w-4xl mx-auto"
            >
              Experience Premium Living at The Woods Kasauli
            </motion.p>

            <motion.div
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8, delay: 0.4 }}
            >
              <Link
                href="#contact"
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
              </Link>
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

            <div className="space-y-20">
              {villaTypes.map((villa, index) => (
                <motion.div
                  key={index}
                  initial={{ opacity: 0, y: 50 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.8, delay: index * 0.1 }}
                  viewport={{ once: true }}
                  className={`flex flex-col ${
                    index % 2 === 0 ? 'lg:flex-row' : 'lg:flex-row-reverse'
                  } gap-12 items-center`}
                >
                  {/* Image */}
                  <div className="w-full lg:w-1/2">
                    <div className="relative h-[400px] rounded-2xl overflow-hidden shadow-xl group">
                      <Image
                        src={villa.image}
                        alt={villa.title}
                        fill
                        className="object-cover transition-transform duration-700 group-hover:scale-110"
                      />
                      <div className="absolute inset-0 bg-gradient-to-t from-black/50 to-transparent" />
                    </div>
                  </div>

                  {/* Content */}
                  <div className="w-full lg:w-1/2">
                    <h3 className="text-3xl sm:text-4xl font-bold text-gray-900 mb-4">{villa.title}</h3>
                    <p className="text-lg text-gray-600 mb-6">{villa.description}</p>

                    <div className="bg-emerald-50 rounded-2xl p-6">
                      <h4 className="text-xl font-semibold text-emerald-900 mb-4">Highlights</h4>
                      <ul className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                        {villa.highlights.map((highlight, idx) => (
                          <li key={idx} className="flex items-start">
                            <svg
                              className="w-5 h-5 text-emerald-600 mt-0.5 mr-2 flex-shrink-0"
                              fill="currentColor"
                              viewBox="0 0 20 20"
                            >
                              <path
                                fillRule="evenodd"
                                d="M10 18a8 8 0 100-16 8 8 0 000 16zm3.707-9.293a1 1 0 00-1.414-1.414L9 10.586 7.707 9.293a1 1 0 00-1.414 1.414l2 2a1 1 0 001.414 0l4-4z"
                                clipRule="evenodd"
                              />
                            </svg>
                            <span className="text-gray-700">{highlight}</span>
                          </li>
                        ))}
                      </ul>
                    </div>
                  </div>
                </motion.div>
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
              <p className="text-xl text-gray-700 leading-relaxed mb-8">
                Owning a villa at The Woods Kasauli is more than purchasing a property—it's investing in a premium
                lifestyle. With the increasing demand for luxury homes in Kasauli, these villas offer excellent
                long-term value, making them an ideal choice for homeowners and investors alike.
              </p>
              <Link
                href="#contact"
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
              </Link>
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
        <div id="contact">
          <Contact />
        </div>
      </main>
      <Footer />
    </>
  );
}
