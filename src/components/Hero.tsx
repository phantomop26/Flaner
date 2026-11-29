'use client';

import Link from 'next/link';

export default function Hero() {
  return (
    <div className="relative overflow-hidden">
      {/* Animated Background Gradient */}
      <div className="absolute inset-0 bg-gradient-to-br from-indigo-50 via-white to-purple-50">
        <div className="absolute top-0 left-1/2 -translate-x-1/2 w-96 h-96 bg-indigo-200/30 rounded-full blur-3xl animate-pulse" />
        <div className="absolute bottom-0 right-0 w-96 h-96 bg-purple-200/30 rounded-full blur-3xl animate-pulse" />
      </div>

      <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-24 sm:py-32">
        <div className="text-center space-y-8">
          {/* Badge */}
          <div className="inline-flex items-center gap-2 px-4 py-2 bg-indigo-100/50 border border-indigo-200/50 rounded-full backdrop-blur-sm">
            <span className="w-2 h-2 bg-indigo-600 rounded-full animate-pulse" />
            <span className="text-sm font-medium text-indigo-700">Welcome to Flaner</span>
          </div>

          {/* Main Headline */}
          <div className="space-y-6">
            <h1 className="text-5xl sm:text-6xl lg:text-7xl font-bold tracking-tight">
              <span className="bg-gradient-to-r from-indigo-600 via-purple-600 to-pink-600 bg-clip-text text-transparent">
                Discover NYC's Art Scene
              </span>
              <br />
              <span className="text-gray-900">Like Never Before</span>
            </h1>
            <p className="text-xl text-gray-600 max-w-2xl mx-auto leading-relaxed">
              Explore galleries, discover emerging artists, and unlock investment opportunities in one beautiful, centralized platform built for art lovers and collectors.
            </p>
          </div>

          {/* CTA Buttons */}
          <div className="flex flex-col sm:flex-row gap-4 justify-center pt-4">
            <Link
              href="/galleries"
              className="inline-flex items-center justify-center gap-2 bg-gradient-to-r from-indigo-600 to-purple-600 text-white px-8 py-4 rounded-xl font-semibold hover:shadow-lg hover:shadow-indigo-500/30 transition-all hover:scale-105 group"
            >
              Explore Galleries
              <svg className="w-5 h-5 group-hover:translate-x-1 transition-transform" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13 7l5 5m0 0l-5 5m5-5H6" />
              </svg>
            </Link>
            <Link
              href="/map"
              className="inline-flex items-center justify-center gap-2 bg-white border-2 border-indigo-200 text-indigo-600 px-8 py-4 rounded-xl font-semibold hover:bg-indigo-50 transition-all group"
            >
              <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 19V6l12-3v13M9 19c0 1.105-1.343 2-3 2s-3-.895-3-2m3 0c0 1.105-1.343 2-3 2s-3-.895-3-2m3 0V9m12 0c0 1.105-1.343 2-3 2s-3-.895-3-2m3 0c0 1.105-1.343 2-3 2s-3-.895-3-2m3 0V6" />
              </svg>
              View Map
            </Link>
          </div>

          {/* Stats */}
          <div className="grid grid-cols-3 gap-6 pt-12 border-t border-gray-200/50">
            <div className="space-y-1">
              <div className="text-3xl font-bold text-indigo-600">500+</div>
              <div className="text-sm text-gray-600">Galleries Listed</div>
            </div>
            <div className="space-y-1">
              <div className="text-3xl font-bold text-purple-600">1000+</div>
              <div className="text-sm text-gray-600">Artists Discovered</div>
            </div>
            <div className="space-y-1">
              <div className="text-3xl font-bold text-pink-600">10K+</div>
              <div className="text-sm text-gray-600">Active Collectors</div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
