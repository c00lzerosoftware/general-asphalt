'use client';

import Link from 'next/link';
import { useState } from 'react';
import { FaPhone, FaBars, FaTimes } from 'react-icons/fa';

const basePath = process.env.NODE_ENV === 'production' ? '/general-asphalt' : '';

export default function Header() {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  const navigation = [
    { name: 'Home', href: '/' },
    { name: 'Services', href: '/services' },
    { name: 'Gallery', href: '/gallery' },
    { name: 'Commercial', href: '/commercial' },
    { name: 'About', href: '/about' },
    { name: 'Free Estimate', href: '/quote' },
    { name: 'Contact', href: '/contact' },
  ];

  return (
    <header className="bg-primary-black text-white sticky top-0 z-50 shadow-lg">
      <div className="container-custom">
        <div className="flex items-center justify-between py-4">
          {/* Logo */}
          <Link href="/" className="text-2xl font-bold">
            General Asphalt
          </Link>

          {/* Desktop Phone Numbers */}
          <div className="hidden lg:flex items-center gap-4">
            <a href="tel:2256679165" className="flex items-center gap-2 hover:text-accent-orange transition">
              <FaPhone />
              <span className="font-semibold">(225) 667-9165</span>
            </a>
            <span className="text-gray-400">|</span>
            <a href="tel:2254392765" className="flex items-center gap-2 hover:text-accent-orange transition">
              <FaPhone />
              <span className="font-semibold">(225) 439-2765</span>
            </a>
          </div>

          {/* Mobile Menu Button */}
          <button
            onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
            className="lg:hidden text-2xl"
            aria-label="Toggle menu"
          >
            {mobileMenuOpen ? <FaTimes /> : <FaBars />}
          </button>
        </div>

        {/* Desktop Navigation */}
        <nav className="hidden lg:block border-t border-gray-700">
          <ul className="flex items-center justify-center gap-1">
            {navigation.map((item) => (
              <li key={item.name}>
                <Link
                  href={`${basePath}${item.href}`}
                  className="block px-4 py-3 hover:bg-accent-orange hover:text-white transition"
                >
                  {item.name}
                </Link>
              </li>
            ))}
          </ul>
        </nav>

        {/* Mobile Navigation */}
        {mobileMenuOpen && (
          <nav className="lg:hidden py-4 border-t border-gray-700">
            <ul className="space-y-2">
              {navigation.map((item) => (
                <li key={item.name}>
                  <Link
                    href={`${basePath}${item.href}`}
                    className="block px-4 py-2 hover:bg-accent-orange transition rounded"
                    onClick={() => setMobileMenuOpen(false)}
                  >
                    {item.name}
                  </Link>
                </li>
              ))}
              <li className="px-4 py-2">
                <a href="tel:2256679165" className="flex items-center gap-2 text-accent-orange font-semibold">
                  <FaPhone />
                  (225) 667-9165
                </a>
              </li>
              <li className="px-4 py-2">
                <a href="tel:2254392765" className="flex items-center gap-2 text-accent-orange font-semibold">
                  <FaPhone />
                  (225) 439-2765
                </a>
              </li>
            </ul>
          </nav>
        )}
      </div>
    </header>
  );
}
