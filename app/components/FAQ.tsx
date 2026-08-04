'use client';

import { motion } from 'framer-motion';
import { useState } from 'react';

const faqs = [
  {
    question: 'Where is The Woods Kasauli located and how accessible is it?',
    answer: "Located in Village Bhalori, Shamaghat, Kasauli (Solan District, HP - 173236). It's 60-70 km from Chandigarh Airport (1.5-2 hours), 30 km from Kalka Railway Station, and just 10 km from Dharampur Heritage Railway Station.",
  },
  {
    question: 'What is the villa configuration and total number of units?',
    answer: 'The Woods Kasauli offers only 10 exclusive 4 BHK luxury villas. Each villa spans 3 floors: Ground Floor (living, dining, kitchen, 1 bedroom), First Floor (2 bedrooms, lounge), and Second Floor (1 bedroom, gym space, open & covered terraces). Every villa includes a private lawn and covered parking for 2+ vehicles.',
  },
  {
    question: 'What are the key features and finishes included?',
    answer: 'Premium specifications include earthquake-resistant RCC construction, vitrified tiles in living areas, laminated wooden flooring in bedrooms, modular kitchen with granite countertops, European WC with chrome fittings, UPVC/aluminum glazed windows, and acrylic emulsion walls throughout.',
  },
  {
    question: 'What amenities are provided in the community?',
    answer: 'Multi-level clubhouse with gymnasium and indoor games, 24/7 CCTV security with panic alarm systems, power backup, purified water supply, rainwater harvesting, professional lighting, fire safety equipment, and beautifully landscaped common areas.',
  },
  {
    question: 'What is the price range and payment plan?',
    answer: 'Flexible construction-linked payment plans are available. Contact our sales team for current offers and detailed payment schedules.',
  },
  {
    question: 'Is the project legally approved, and what is the ownership type?',
    answer: 'Yes, The Woods Kasauli has all necessary approvals from local authorities and complies with Himachal Pradesh building regulations. The property is freehold with clear title. All documentation including sale deed, occupancy certificate, and completion certificate will be provided at possession.',
  },
  {
    question: 'Can I customize my villa, and are they furnished?',
    answer: 'Yes, customization options are available during the construction phase. Villas are delivered semi-furnished with a modular kitchen and wardrobes installed. Full furnishing services are available at additional cost. Contact us to discuss your requirements.',
  },
  {
    question: 'Is this suitable for permanent living or investment purposes?',
    answer: "Both! The Woods Kasauli is designed for year-round living with all modern amenities, making it perfect as a permanent residence, weekend retreat, or holiday home. The villas also offer excellent rental income potential during peak tourist seasons, making them a sound investment in Kasauli's growing premium property market.",
  },
  {
    question: 'How can I schedule a site visit or get more information?',
    answer: 'Fill out the form on our website or call us at +91 79018 55951 to schedule a site visit',
  },
];

export default function FAQ() {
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
                <h3 className="text-lg font-semibold text-gray-900 pr-4">
                  {faq.question}
                </h3>
                <span className="text-2xl text-gray-600">
                  {openIndex === index ? '−' : '+'}
                </span>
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
