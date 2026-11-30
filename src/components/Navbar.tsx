'use client';

import Link from 'next/link';
import { useState, Suspense } from 'react';
import { usePathname } from 'next/navigation';

function NavbarContent() {
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const pathname = usePathname();

  const isActive = (href: string) => pathname === href;

  return (
    <nav className="sticky top-0 z-50 bg-white border-b border-neutral-200">
      <div className="max-w-7xl mx-auto px-6">
        <div className="flex justify-between items-center h-16">
          {/* Logo */}
          <Link href="/" className="flex items-center gap-2 group">
            <div className="h-8 w-32 flex items-center">
              <img src="/logo.svg" alt="Flâner" className="h-full w-full object-contain" />
            </div>
          </Link>

          {/* Desktop Navigation */}
          <div className="hidden md:flex gap-8 items-center">
            <Link
              href="/galleries"
              className={`text-16 transition-colors ${
                isActive('/galleries')
                  ? 'text-neutral-900 border-b-2 border-neutral-900'
                  : 'text-neutral-600 hover:text-neutral-900'
              }`}
            >
              Galleries
            </Link>
            <Link
              href="/explore"
              className={`text-16 transition-colors ${
                isActive('/explore')
                  ? 'text-neutral-900 border-b-2 border-neutral-900'
                  : 'text-neutral-600 hover:text-neutral-900'
              }`}
            >
              Explore
            </Link>
            <Link
              href="/map"
              className={`text-16 transition-colors ${
                isActive('/map')
                  ? 'text-neutral-900 border-b-2 border-neutral-900'
                  : 'text-neutral-600 hover:text-neutral-900'
              }`}
            >
              Map
            </Link>
            <Link
              href="/about"
              className={`text-16 transition-colors ${
                isActive('/about')
                  ? 'text-neutral-900 border-b-2 border-neutral-900'
                  : 'text-neutral-600 hover:text-neutral-900'
              }`}
            >
              About
            </Link>
          </div>

          {/* Auth Buttons */}
          <div className="hidden md:flex gap-4 items-center">
            <Link
              href="/auth/login"
              className="text-16 text-neutral-600 hover:text-neutral-900 transition-colors"
            >
              Sign In
            </Link>
            <Link
              href="/auth/signup"
              className="text-16 font-medium text-white bg-neutral-900 px-6 py-2 hover:bg-neutral-800 transition-colors"
            >
              Sign Up
            </Link>
          </div>

          {/* Mobile Menu Button */}
          <button
            onClick={() => setIsMenuOpen(!isMenuOpen)}
            className="md:hidden p-2 text-neutral-600 hover:text-neutral-900 transition-colors"
            aria-label="Toggle menu"
          >
            <svg className="w-6 h-6" fill="none" stroke="currentColor" strokeWidth={1.5} viewBox="0 0 24 24">
              {isMenuOpen ? (
                <path strokeLinecap="round" strokeLinejoin="round" d="M6 18L18 6M6 6l12 12" />
              ) : (
                <path strokeLinecap="round" strokeLinejoin="round" d="M3.75 6.75h16.5M3.75 12h16.5M3.75 17.25h16.5" />
              )}
            </svg>
          </button>
        </div>

        {/* Mobile Menu */}
        {isMenuOpen && (
          <div className="md:hidden border-t border-neutral-200 py-4 space-y-3">
            <Link href="/galleries" className="block text-16 text-neutral-600 hover:text-neutral-900 py-2 transition-colors">
              Galleries
            </Link>
            <Link href="/explore" className="block text-16 text-neutral-600 hover:text-neutral-900 py-2 transition-colors">
              Explore
            </Link>
            <Link href="/map" className="block text-16 text-neutral-600 hover:text-neutral-900 py-2 transition-colors">
              Map
            </Link>
            <Link href="/about" className="block text-16 text-neutral-600 hover:text-neutral-900 py-2 transition-colors">
              About
            </Link>
            <div className="flex gap-3 pt-2 border-t border-neutral-200">
              <Link href="/auth/login" className="flex-1 text-center text-16 text-neutral-600 py-2 hover:text-neutral-900 transition-colors">
                Sign In
              </Link>
              <Link
                href="/auth/signup"
                className="flex-1 text-center text-16 font-medium text-white bg-neutral-900 py-2 hover:bg-neutral-800 transition-colors"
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

export default function Navbar() {
  return (
    <Suspense fallback={<nav className="sticky top-0 z-50 bg-white border-b border-neutral-200 h-16" />}>
      <NavbarContent />
    </Suspense>
  );
}
