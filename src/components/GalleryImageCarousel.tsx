'use client';

import { useState, useEffect } from 'react';

const galleryImages = [
  {
    id: 1,
    name: 'Gagosian Gallery',
    color: 'bg-gradient-to-br from-slate-800 to-slate-900',
  },
  {
    id: 2,
    name: 'Hauser & Wirth',
    color: 'bg-gradient-to-br from-amber-50 to-orange-100',
  },
  {
    id: 3,
    name: 'Pace Gallery',
    color: 'bg-gradient-to-br from-blue-50 to-blue-100',
  },
  {
    id: 4,
    name: 'David Castillo',
    color: 'bg-gradient-to-br from-purple-50 to-pink-100',
  },
  {
    id: 5,
    name: 'Lehmann Maupin',
    color: 'bg-gradient-to-br from-emerald-50 to-teal-100',
  },
  {
    id: 6,
    name: 'Sperone Westwater',
    color: 'bg-gradient-to-br from-rose-50 to-red-100',
  },
];

export default function GalleryImageCarousel() {
  const [currentIndex, setCurrentIndex] = useState(0);

  useEffect(() => {
    const timer = setInterval(() => {
      setCurrentIndex((prev) => (prev + 1) % galleryImages.length);
    }, 4000);
    return () => clearInterval(timer);
  }, []);

  const handlePrev = () => {
    setCurrentIndex((prev) => (prev - 1 + galleryImages.length) % galleryImages.length);
  };

  const handleNext = () => {
    setCurrentIndex((prev) => (prev + 1) % galleryImages.length);
  };

  return (
    <div className="bg-white pt-12 px-6 pb-0">
      <div className="max-w-7xl mx-auto">
        {/* Image Carousel Container */}
        <div className="relative group">
          {/* Main Image Display */}
          <div className="relative overflow-hidden rounded-lg border border-neutral-200 h-96 md:h-[500px] lg:h-[550px]">
            {/* Images */}
            <div className="relative w-full h-full">
              {galleryImages.map((image, index) => (
                <div
                  key={image.id}
                  className={`absolute inset-0 transition-opacity duration-1000 ease-in-out ${
                    index === currentIndex ? 'opacity-100' : 'opacity-0'
                  }`}
                >
                  {/* Gradient Background (placeholder for real images) */}
                  <div className={`w-full h-full ${image.color} flex items-center justify-center`}>
                    <div className="text-center space-y-6">
                      {/* Large Icon */}
                      <div className="text-6xl md:text-7xl animate-pulse">🎨</div>
                      {/* Gallery Name */}
                      <div className="space-y-2">
                        <h3 className="text-24 md:text-28 font-semibold text-neutral-900">
                          {image.name}
                        </h3>
                        <p className="text-14 md:text-16 text-neutral-600">
                          Gallery showcase and artwork display
                        </p>
                      </div>
                    </div>
                  </div>
                </div>
              ))}
            </div>

            {/* Navigation Buttons */}
            <button
              onClick={handlePrev}
              className="absolute left-4 top-1/2 -translate-y-1/2 z-10 flex items-center justify-center w-12 h-12 bg-white border border-neutral-200 hover:border-neutral-900 text-neutral-600 hover:text-neutral-900 transition-all duration-300 opacity-0 group-hover:opacity-100"
              aria-label="Previous gallery"
            >
              <svg className="w-5 h-5" fill="none" stroke="currentColor" strokeWidth="1.5" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" d="M15.75 19.5L8.25 12l7.5-7.5" />
              </svg>
            </button>

            <button
              onClick={handleNext}
              className="absolute right-4 top-1/2 -translate-y-1/2 z-10 flex items-center justify-center w-12 h-12 bg-white border border-neutral-200 hover:border-neutral-900 text-neutral-600 hover:text-neutral-900 transition-all duration-300 opacity-0 group-hover:opacity-100"
              aria-label="Next gallery"
            >
              <svg className="w-5 h-5" fill="none" stroke="currentColor" strokeWidth="1.5" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" d="M8.25 4.5L15.75 12l-7.5 7.5" />
              </svg>
            </button>

            {/* Indicators */}
            <div className="absolute bottom-6 left-1/2 -translate-x-1/2 z-10 flex gap-2">
              {galleryImages.map((_, index) => (
                <button
                  key={index}
                  onClick={() => setCurrentIndex(index)}
                  className={`h-2 transition-all duration-300 ${
                    index === currentIndex
                      ? 'bg-neutral-900 w-8'
                      : 'bg-white/50 w-2 hover:bg-white/70'
                  }`}
                  aria-label={`Go to gallery ${index + 1}`}
                />
              ))}
            </div>

            {/* Counter */}
            <div className="absolute top-6 right-6 px-3 py-1 bg-black/50 text-white rounded text-12 font-medium backdrop-blur-sm">
              {currentIndex + 1} / {galleryImages.length}
            </div>
          </div>

          {/* Gallery Navigation - Below carousel */}
          <div className="mt-6 pb-12 border-b border-neutral-200">
            {/* Thumbnail Strip */}
            <div className="overflow-x-auto scrollbar-hide">
              <div className="flex gap-3 pb-4">
                {galleryImages.map((image, index) => (
                  <button
                    key={image.id}
                    onClick={() => setCurrentIndex(index)}
                    className={`flex-shrink-0 w-20 h-20 rounded border-2 transition-all duration-300 ${
                      index === currentIndex
                        ? 'border-neutral-900 opacity-100'
                        : 'border-neutral-200 opacity-60 hover:opacity-100'
                    } ${image.color}`}
                    title={image.name}
                  />
                ))}
              </div>
            </div>

            {/* Gallery Title and Description */}
            <div className="mt-6 space-y-3">
              <h2 className="text-24 font-medium text-neutral-900">
                {galleryImages[currentIndex].name}
              </h2>
              <p className="text-16 text-neutral-600 max-w-2xl">
                Explore this featured gallery space and discover curated artworks from emerging and established artists.
              </p>
              <a
                href={`/gallery/${currentIndex + 1}`}
                className="inline-flex items-center gap-2 mt-4 text-14 font-medium text-neutral-900 hover:text-neutral-600 transition-colors group"
              >
                View gallery
                <svg className="w-4 h-4 group-hover:translate-x-1 transition-transform" fill="none" stroke="currentColor" strokeWidth="1.5" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" d="M13.5 4.5L21 12m0 0l-7.5 7.5M21 12H3" />
                </svg>
              </a>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
