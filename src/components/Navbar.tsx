'use client';

import Link from 'next/link';
import { useState } from 'react';
import { useRouter } from 'next/navigation';

export default function Navbar() {
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const router = useRouter();

  return (
    <nav className="sticky top-0 z-50 bg-white/80 backdrop-blur-xl border-b border-gray-200/50 shadow-sm">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between items-center h-16">
          {/* Logo */}
          <Link href="/" className="flex items-center gap-2 group">
            <div className="w-8 h-8 bg-gradient-to-br from-indigo-600 to-purple-600 rounded-lg flex items-center justify-center group-hover:shadow-lg group-hover:shadow-indigo-500/30 transition-all">
              <span className="text-white font-bold text-lg">F</span>
            </div>
            <span className="text-xl font-bold bg-gradient-to-r from-indigo-600 to-purple-600 bg-clip-text text-transparent">
              Flaner
            </span>
          </Link>

          {/* Desktop Navigation */}
          <div className="hidden md:flex gap-8 items-center">
            <Link
              href="/galleries"
              className="text-gray-600 hover:text-indigo-600 font-medium transition-colors"
            >
              Galleries
            </Link>
            <Link
              href="/explore"
              className="text-gray-600 hover:text-indigo-600 font-medium transition-colors"
            >
              Explore
            </Link>
            <Link
              href="/map"
              className="text-gray-600 hover:text-indigo-600 font-medium transition-colors"
            >
              Map
            </Link>
            <Link
              href="/about"
              className="text-gray-600 hover:text-indigo-600 font-medium transition-colors"
            >
              About
            </Link>
            <Link
              href="/contact"
              className="text-gray-600 hover:text-indigo-600 font-medium transition-colors"
            >
              Contact
            </Link>
          </div>

          {/* Auth Buttons */}
          <div className="hidden md:flex gap-3 items-center">
            <Link
              href="/auth/login"
              className="text-gray-600 hover:text-indigo-600 font-medium transition-colors px-4 py-2"
            >
              Sign In
            </Link>
            <Link
              href="/auth/signup"
              className="bg-gradient-to-r from-indigo-600 to-purple-600 text-white px-6 py-2 rounded-lg font-medium hover:shadow-lg hover:shadow-indigo-500/30 transition-all hover:scale-105"
            >
              Sign Up
            </Link>
          </div>

          {/* Mobile Menu Button */}
          <button
            onClick={() => setIsMenuOpen(!isMenuOpen)}
            className="md:hidden p-2 hover:bg-gray-100 rounded-lg transition-colors"
          >
            <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              {isMenuOpen ? (
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
              ) : (
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 6h16M4 12h16M4 18h16" />
              )}
            </svg>
          </button>
        </div>

        {/* Mobile Menu */}
        {isMenuOpen && (
          <div className="md:hidden border-t border-gray-200/50 py-4 space-y-3 animate-in fade-in slide-in-from-top-2">
            <Link href="/galleries" className="block text-gray-600 hover:text-indigo-600 font-medium py-2">
              Galleries
            </Link>
            <Link href="/explore" className="block text-gray-600 hover:text-indigo-600 font-medium py-2">
              Explore
            </Link>
            <Link href="/map" className="block text-gray-600 hover:text-indigo-600 font-medium py-2">
              Map
            </Link>
            <Link href="/about" className="block text-gray-600 hover:text-indigo-600 font-medium py-2">
              About
            </Link>
            <Link href="/contact" className="block text-gray-600 hover:text-indigo-600 font-medium py-2">
              Contact
            </Link>
            <div className="flex gap-2 pt-2 border-t border-gray-200/50">
              <Link href="/auth/login" className="flex-1 text-center text-indigo-600 font-medium py-2">
                Sign In
              </Link>
              <Link
                href="/auth/signup"
                className="flex-1 bg-gradient-to-r from-indigo-600 to-purple-600 text-white rounded-lg font-medium py-2 text-center"
              >
                Sign Up
              </Link>
            </div>
          </div>
        )}
      </div>
    </nav>
  );
}
