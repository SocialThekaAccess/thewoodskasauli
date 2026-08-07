'use client';

import Image from 'next/image';
import Link from 'next/link';
import { FaEnvelope, FaMapMarkerAlt, FaPhone } from 'react-icons/fa';

export default function Footer() {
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
            <a
              href="https://mail.google.com/mail/?view=cm&fs=1&to=info.thewoodskasauli@gmail.com"
              target="_blank"
              rel="noopener noreferrer"
              className="text-gray-400 hover:text-white transition"
            >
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
            <a
              href="tel:+917901855951"
              className="text-gray-400 hover:text-white transition"
            >
              +91 79018 55951
            </a>
          </div>
        </div>

        <div className="border-t border-gray-800 pt-8 flex flex-col md:flex-row justify-between items-center">
          <p className="text-gray-400 text-sm mb-4 md:mb-0">
            © 2025 THE WOODS KASAULI – Luxury 4 BHK Lifestyle VIllas Amidst the Pines. All rights reserved.
          </p>
          <div className="flex items-center gap-6">
            <Link href="/privacy-policy" className="text-gray-400 hover:text-white transition text-sm">
              Privacy Policy
            </Link>
            <button
              onClick={scrollToTop}
              className="text-gray-400 hover:text-white transition text-sm flex items-center gap-2"
            >
              Back Top ↑
            </button>
          </div>
        </div>
      </div>
    </footer>
  );
}
