'use client';

import { useState, useEffect } from 'react';

interface Feature {
  id: string;
  title: string;
  description: string;
}

const features: Feature[] = [
  {
    id: 'gallery',
    title: 'Gallery Discovery',
    description: 'Find galleries by location, style, and specialty. Connect with featured artists and explore curated collections.',
  },
  {
    id: 'map',
    title: 'Interactive Map',
    description: 'Explore NYC galleries on a visual map. Find exhibitions and events near you in real-time.',
  },
  {
    id: 'recommendations',
    title: 'Smart Recommendations',
    description: 'Get personalized gallery suggestions based on your preferences and browsing history.',
  },
  {
    id: 'insights',
    title: 'Investment Insights',
    description: 'Track art market trends and discover investment opportunities with detailed analytics.',
  },
  {
    id: 'network',
    title: 'Artist Network',
    description: 'Connect with emerging artists and collectors. Build your professional art network.',
  },
  {
    id: 'save',
    title: 'Save & Share',
    description: 'Bookmark your favorites and share discoveries with friends seamlessly.',
  },
];

export default function FeatureCarousel() {
  const [current, setCurrent] = useState(0);
  const [autoPlay, setAutoPlay] = useState(true);

  useEffect(() => {
    if (!autoPlay) return;

    const timer = setInterval(() => {
      setCurrent((prev) => (prev + 1) % features.length);
    }, 5000);

    return () => clearInterval(timer);
  }, [autoPlay]);

  const handlePrev = () => {
    setAutoPlay(false);
    setCurrent((prev) => (prev - 1 + features.length) % features.length);
  };

  const handleNext = () => {
    setAutoPlay(false);
    setCurrent((prev) => (prev + 1) % features.length);
  };

  // Resume autoplay after 10 seconds of manual interaction
  useEffect(() => {
    if (!autoPlay) {
      const timer = setTimeout(() => setAutoPlay(true), 10000);
      return () => clearTimeout(timer);
    }
  }, [autoPlay]);

  const feature = features[current];

  return (
    <div className="bg-white py-20 px-6">
      <div className="max-w-7xl mx-auto">
        <div className="space-y-12">
          {/* Header */}
          <div className="text-center space-y-4">
            <h2 className="text-28 font-medium text-neutral-900">What you can do</h2>
            <p className="text-16 text-neutral-600 max-w-2xl mx-auto">
              Discover powerful features designed to help you explore, connect, and invest in NYC's art scene.
            </p>
          </div>

          {/* Carousel */}
          <div className="bg-neutral-50 border border-neutral-200 rounded-lg overflow-hidden">
            {/* Feature Display */}
            <div className="min-h-80 flex flex-col justify-between p-8 md:p-12">
              <div className="space-y-6">
                <div className="inline-flex items-center justify-center w-14 h-14 bg-neutral-900 rounded-lg">
                  <span className="text-24 text-white">
                    {feature.id === 'gallery' && '🎨'}
                    {feature.id === 'map' && '🗺️'}
                    {feature.id === 'recommendations' && '💡'}
                    {feature.id === 'insights' && '📊'}
                    {feature.id === 'network' && '👥'}
                    {feature.id === 'save' && '📱'}
                  </span>
                </div>
                <div className="space-y-3">
                  <h3 className="text-28 font-medium text-neutral-900">{feature.title}</h3>
                  <p className="text-18 text-neutral-600 leading-relaxed max-w-2xl">{feature.description}</p>
                </div>
              </div>

              {/* Navigation */}
              <div className="flex items-center justify-between pt-8">
                <button
                  onClick={handlePrev}
                  className="flex items-center justify-center w-12 h-12 border border-neutral-200 hover:border-neutral-900 text-neutral-600 hover:text-neutral-900 transition-colors"
                  aria-label="Previous feature"
                >
                  <svg className="w-5 h-5" fill="none" stroke="currentColor" strokeWidth="1.5" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" d="M15.75 19.5L8.25 12l7.5-7.5" />
                  </svg>
                </button>

                {/* Indicators */}
                <div className="flex gap-2">
                  {features.map((_, index) => (
                    <button
                      key={index}
                      onClick={() => {
                        setAutoPlay(false);
                        setCurrent(index);
                      }}
                      className={`h-2 transition-all ${
                        index === current
                          ? 'bg-neutral-900 w-6'
                          : 'bg-neutral-300 w-2 hover:bg-neutral-400'
                      }`}
                      aria-label={`Go to feature ${index + 1}`}
                    />
                  ))}
                </div>

                <button
                  onClick={handleNext}
                  className="flex items-center justify-center w-12 h-12 border border-neutral-200 hover:border-neutral-900 text-neutral-600 hover:text-neutral-900 transition-colors"
                  aria-label="Next feature"
                >
                  <svg className="w-5 h-5" fill="none" stroke="currentColor" strokeWidth="1.5" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" d="M8.25 4.5L15.75 12l-7.5 7.5" />
                  </svg>
                </button>
              </div>

              {/* Counter */}
              <div className="text-center pt-4">
                <span className="text-14 text-neutral-500">
                  {current + 1} / {features.length}
                </span>
              </div>
            </div>
          </div>

          {/* CTA */}
          <div className="text-center">
            <a
              href="/galleries"
              style={{
                backgroundColor: '#0F0F0F',
                color: '#FFFFFF',
              }}
              className="inline-flex items-center justify-center gap-2 px-8 py-3 font-medium text-16 hover:opacity-90 transition-opacity"
            >
              Explore galleries
              <svg className="w-4 h-4" fill="none" stroke="currentColor" strokeWidth="1.5" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" d="M13.5 4.5L21 12m0 0l-7.5 7.5M21 12H3" />
              </svg>
            </a>
          </div>
        </div>
      </div>
    </div>
  );
}
