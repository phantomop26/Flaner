'use client';

import Navbar from '@/components/Navbar';
import FeatureCard from '@/components/FeatureCard';
import Footer from '@/components/Footer';

export default function AboutPage() {
  const values = [
    {
      icon: '🎯',
      title: 'Accessibility',
      description: 'Making NYC art discovery accessible to everyone, regardless of background.',
    },
    {
      icon: '🌟',
      title: 'Quality',
      description: 'Curating only the finest galleries and artists for our community.',
    },
    {
      icon: '🤝',
      title: 'Community',
      description: 'Building connections between collectors, artists, and galleries.',
    },
  ];

  return (
    <>
      <Navbar />

      <main className="bg-white">
        {/* Hero */}
        <section className="border-b border-neutral-200 py-20 px-6">
          <div className="max-w-7xl mx-auto text-center space-y-6">
            <h1 className="text-32 font-medium text-neutral-900">About Flaner</h1>
            <p className="text-16 text-neutral-600 max-w-2xl mx-auto">
              We're on a mission to transform how people discover and engage with NYC's vibrant art scene.
            </p>
          </div>
        </section>

        {/* Mission */}
        <section className="py-20 px-6 border-b border-neutral-200">
          <div className="max-w-7xl mx-auto">
            <div className="space-y-6">
              <h2 className="text-24 font-medium text-neutral-900">Our mission</h2>
              <p className="text-16 text-neutral-600 leading-relaxed max-w-3xl">
                Flaner was founded with a simple belief: discovering art shouldn't be complicated. We built a platform that connects art lovers, collectors, and investors with the most compelling galleries and artists in New York City.
              </p>
            </div>
          </div>
        </section>

        {/* Values */}
        <section className="py-20 px-6 border-b border-neutral-200">
          <div className="max-w-7xl mx-auto">
            <h2 className="text-24 font-medium text-neutral-900 text-center mb-16">Our values</h2>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
              {values.map((value, i) => (
                <FeatureCard key={i} {...value} />
              ))}
            </div>
          </div>
        </section>

        {/* CTA */}
        <section className="py-20 px-6">
          <div className="max-w-4xl mx-auto text-center space-y-6">
            <h2 className="text-24 font-medium text-neutral-900">Join our community</h2>
            <p className="text-16 text-neutral-600">
              Start exploring the NYC art scene today.
            </p>
            <a
              href="/galleries"
              style={{
                backgroundColor: '#0F0F0F',
                color: '#FFFFFF',
              }}
              className="inline-flex items-center justify-center gap-2 px-8 py-3 font-medium text-16 hover:bg-opacity-90 transition-colors"
            >
              Explore Now
              <svg className="w-4 h-4" fill="none" stroke="currentColor" strokeWidth="1.5" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" d="M13.5 4.5L21 12m0 0l-7.5 7.5M21 12H3" />
              </svg>
            </a>
          </div>
        </section>
      </main>

      <Footer />
    </>
  );
}
