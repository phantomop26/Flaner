'use client';

import Link from 'next/link';

export default function Hero() {
  return (
    <section className="bg-white py-24 px-6">
      <div className="max-w-7xl mx-auto space-y-12">
        
        {/* Main headline - typography focused */}
        <div className="space-y-6 max-w-3xl">
          <h1 className="text-32 font-medium text-neutral-900">
            Discover NYC's art scene
          </h1>
          <p className="text-16 text-neutral-600 leading-relaxed">
            Explore galleries, discover emerging artists, and unlock investment opportunities in one centralized platform built for art lovers and collectors.
          </p>
          <p className="text-14 text-neutral-500 leading-relaxed">
            Browse 40+ premier galleries across Manhattan, Chelsea, Brooklyn and beyond. Get personalized recommendations based on your interests, track art market trends, and connect with the vibrant NYC art community—all in one place.
          </p>
        </div>

        {/* CTA Buttons - simple, clean */}
        <div className="flex flex-col sm:flex-row gap-4">
          <Link
            href="/galleries"
            className="inline-flex items-center justify-center gap-2 bg-neutral-900 text-white px-6 py-3 hover:bg-neutral-800 transition-all duration-300 font-medium text-16 group"
          >
            Explore Galleries
            <svg className="w-4 h-4 group-hover:translate-x-1 transition-transform" fill="none" stroke="currentColor" strokeWidth="1.5" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" d="M13.5 4.5L21 12m0 0l-7.5 7.5M21 12H3" />
            </svg>
          </Link>
          <Link
            href="/map"
            className="inline-flex items-center justify-center gap-2 border border-neutral-900 text-neutral-900 px-6 py-3 hover:bg-neutral-900 hover:text-white transition-all duration-300 font-medium text-16 group"
          >
            <svg className="w-4 h-4" fill="none" stroke="currentColor" strokeWidth="1.5" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" d="M9 6.75V15m6-6v8.25m.75-13.5h-12a2.25 2.25 0 00-2.25 2.25v12a2.25 2.25 0 002.25 2.25h12a2.25 2.25 0 002.25-2.25V5.25a2.25 2.25 0 00-2.25-2.25z" />
            </svg>
            View Map
          </Link>
        </div>

        {/* Stats - clean grid */}
        <div className="grid grid-cols-3 gap-8 pt-8 border-t border-neutral-200">
          <div className="space-y-2 group hover:border-b hover:border-neutral-900 pb-4 transition-all duration-300">
            <div className="text-24 font-medium text-neutral-900">40+</div>
            <div className="text-14 text-neutral-600 group-hover:text-neutral-900 transition-colors">Galleries listed</div>
          </div>
          <div className="space-y-2 group hover:border-b hover:border-neutral-900 pb-4 transition-all duration-300">
            <div className="text-24 font-medium text-neutral-900">NYC</div>
            <div className="text-14 text-neutral-600 group-hover:text-neutral-900 transition-colors">Coverage area</div>
          </div>
          <div className="space-y-2 group hover:border-b hover:border-neutral-900 pb-4 transition-all duration-300">
            <div className="text-24 font-medium text-neutral-900">Free</div>
            <div className="text-14 text-neutral-600 group-hover:text-neutral-900 transition-colors">Start exploring</div>
          </div>
        </div>
      </div>
    </section>
  );
}
