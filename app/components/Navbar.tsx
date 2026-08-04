'use client';

import Image from 'next/image';
import Link from 'next/link';

export default function Navbar() {
  return (
    <nav className="fixed top-0 w-full z-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-center items-center h-20">
          <Link href="/" className="flex items-center">
            <Image
              src="/images/logo.webp"
              alt="The Woods Kasauli"
              width={180}
              height={60}
              className="h-12 w-auto"
            />
          </Link>
        </div>
      </div>
    </nav>
  );
}
