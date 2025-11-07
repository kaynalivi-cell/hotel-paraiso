'use client';

import Link from 'next/link';
import { useState } from 'react';
import { Menu, X, Waves } from 'lucide-react';

export default function Navbar() {
  const [isOpen, setIsOpen] = useState(false);

  const navLinks = [
    { href: '/', label: 'Início' },
    { href: '/quartos', label: 'Quartos' },
    { href: '/comodidades', label: 'Comodidades' },
    { href: '/sobre', label: 'Sobre' },
    { href: '/reservas', label: 'Reservas' },
  ];

  return (
    <nav className="bg-white shadow-lg fixed w-full z-50 top-0">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between items-center h-20">
          {/* Logo */}
          <Link href="/" className="flex items-center space-x-2 group">
            <div className="bg-gradient-to-br from-ocean-500 to-ocean-700 p-2 rounded-lg group-hover:scale-110 transition-transform">
              <Waves className="h-8 w-8 text-white" />
            </div>
            <div>
              <h1 className="text-2xl font-bold bg-gradient-to-r from-ocean-600 to-ocean-800 bg-clip-text text-transparent">
                Hotel Paraíso
              </h1>
              <p className="text-xs text-gray-500">Luxury Beach Resort</p>
            </div>
          </Link>

          {/* Desktop Menu */}
          <div className="hidden md:flex items-center space-x-8">
            {navLinks.map((link) => (
              <Link
                key={link.href}
                href={link.href}
                className="text-gray-700 hover:text-ocean-600 font-medium transition-colors relative group"
              >
                {link.label}
                <span className="absolute -bottom-1 left-0 w-0 h-0.5 bg-ocean-600 group-hover:w-full transition-all duration-300"></span>
              </Link>
            ))}
            <Link
              href="/reservas"
              className="bg-gradient-to-r from-ocean-500 to-ocean-600 text-white px-6 py-2.5 rounded-lg hover:from-ocean-600 hover:to-ocean-700 transition-all shadow-md hover:shadow-lg font-medium"
            >
              Reserve Agora
            </Link>
          </div>

          {/* Mobile Menu Button */}
          <button
            onClick={() => setIsOpen(!isOpen)}
            className="md:hidden p-2 rounded-lg hover:bg-gray-100 transition-colors"
          >
            {isOpen ? (
              <X className="h-6 w-6 text-gray-700" />
            ) : (
              <Menu className="h-6 w-6 text-gray-700" />
            )}
          </button>
        </div>
      </div>

      {/* Mobile Menu */}
      {isOpen && (
        <div className="md:hidden bg-white border-t border-gray-200">
          <div className="px-4 pt-2 pb-4 space-y-2">
            {navLinks.map((link) => (
              <Link
                key={link.href}
                href={link.href}
                onClick={() => setIsOpen(false)}
                className="block px-4 py-3 rounded-lg text-gray-700 hover:bg-ocean-50 hover:text-ocean-600 font-medium transition-colors"
              >
                {link.label}
              </Link>
            ))}
            <Link
              href="/reservas"
              onClick={() => setIsOpen(false)}
              className="block text-center bg-gradient-to-r from-ocean-500 to-ocean-600 text-white px-4 py-3 rounded-lg hover:from-ocean-600 hover:to-ocean-700 transition-all font-medium mt-2"
            >
              Reserve Agora
            </Link>
          </div>
        </div>
      )}
    </nav>
  );
}
