'use client';

import Link from 'next/link';
import Image from 'next/image';
import { FaPhone, FaEnvelope, FaMapMarkerAlt, FaWhatsapp } from 'react-icons/fa';

export default function Footer() {
  const PHONE = '917901855951';
  const whatsappLink = (text: string) => `https://wa.me/${PHONE}?text=${encodeURIComponent(text)}`;

  return (
    <footer className="bg-gradient-to-b from-emerald-900 to-emerald-950 text-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-12 mb-12">
          {/* Logo & Description */}
          <div className="lg:col-span-2">
            <Image
              src="/images/whiteKasauliLogo.png"
              alt="The Woods Kasauli"
              width={240}
              height={80}
              className="h-16 w-auto mb-6"
            />
            <p className="text-emerald-100 leading-relaxed mb-6 max-w-md">
              Ten luxury 4BHK villas nestled in the serene hills of Kasauli. Experience the perfect blend of modern
              comfort and natural beauty.
            </p>
          </div>

          {/* Quick Links */}
          <div>
            <h3 className="text-xl font-bold mb-4 text-white">Quick Links</h3>
            <ul className="space-y-3">
              <li>
                <Link href="/" className="text-emerald-100 hover:text-white transition-colors duration-300">
                  Home
                </Link>
              </li>
              <li>
                <Link href="/villas" className="text-emerald-100 hover:text-white transition-colors duration-300">
                  Villas
                </Link>
              </li>
              <li>
                <a
                  href="#contact"
                  className="text-emerald-100 hover:text-white transition-colors duration-300"
                >
                  Contact
                </a>
              </li>
            </ul>
          </div>

          {/* Contact Info */}
          <div>
            <h3 className="text-xl font-bold mb-4 text-white">Get in Touch</h3>
            <ul className="space-y-4">
              <li>
                <a
                  href="tel:+917901855951"
                  className="flex items-center gap-3 text-emerald-100 hover:text-white transition-colors duration-300"
                >
                  <FaPhone className="w-4 h-4" />
                  <span>+91 790 185 5951</span>
                </a>
              </li>
              <li>
                <a
                  href="mailto:info@thewoodskasauli.com"
                  className="flex items-center gap-3 text-emerald-100 hover:text-white transition-colors duration-300"
                >
                  <FaEnvelope className="w-4 h-4" />
                  <span>info@thewoodskasauli.com</span>
                </a>
              </li>
              <li>
                <div className="flex items-start gap-3 text-emerald-100">
                  <FaMapMarkerAlt className="w-4 h-4 mt-1 flex-shrink-0" />
                  <span>Kasauli, Himachal Pradesh, India</span>
                </div>
              </li>
            </ul>
          </div>
        </div>

        {/* WhatsApp CTA */}
        <div className="border-t border-emerald-800 pt-8 mb-8">
          <div className="flex flex-col md:flex-row items-center justify-between gap-6">
            <div>
              <h3 className="text-2xl font-bold mb-2">Ready to Own Your Dream Villa?</h3>
              <p className="text-emerald-100">Connect with us on WhatsApp for instant assistance</p>
            </div>
            <a
              href={whatsappLink('Hi, I am interested in The Woods Kasauli villas. Please share more details.')}
              target="_blank"
              rel="noopener noreferrer"
              className="flex items-center gap-3 px-8 py-4 bg-green-500 hover:bg-green-600 text-white font-semibold rounded-full transition-all duration-300 shadow-lg hover:shadow-xl group"
            >
              <FaWhatsapp className="w-6 h-6" />
              Chat on WhatsApp
              <svg
                className="w-5 h-5 group-hover:translate-x-1 transition-transform"
                fill="none"
                viewBox="0 0 24 24"
                stroke="currentColor"
              >
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17 8l4 4m0 0l-4 4m4-4H3" />
              </svg>
            </a>
          </div>
        </div>

        {/* Bottom Bar */}
        <div className="border-t border-emerald-800 pt-8">
          <div className="flex flex-col md:flex-row items-center justify-between gap-4 text-sm text-emerald-200">
            <p>© {new Date().getFullYear()} The Woods Kasauli. All rights reserved.</p>
            <div className="flex items-center gap-6">
              <Link href="/privacy" className="hover:text-white transition-colors duration-300">
                Privacy Policy
              </Link>
              <Link href="/terms" className="hover:text-white transition-colors duration-300">
                Terms & Conditions
              </Link>
            </div>
          </div>
        </div>
      </div>
    </footer>
  );
}
