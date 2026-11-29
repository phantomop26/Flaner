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
      gradient: 'from-indigo-600 to-purple-600',
    },
    {
      icon: '🌟',
      title: 'Quality',
      description: 'Curating only the finest galleries and artists for our community.',
      gradient: 'from-purple-600 to-pink-600',
    },
    {
      icon: '🤝',
      title: 'Community',
      description: 'Building connections between collectors, artists, and galleries.',
      gradient: 'from-pink-600 to-red-600',
    },
  ];

  return (
    <>
      <Navbar />

      <main className="bg-gradient-to-br from-slate-50 to-slate-100">
        {/* Hero */}
        <section className="bg-gradient-to-br from-indigo-600 to-purple-600 text-white py-20">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center space-y-6">
            <h1 className="text-5xl sm:text-6xl font-bold">About Flaner</h1>
            <p className="text-xl text-indigo-100 max-w-2xl mx-auto">
              We're on a mission to transform how people discover and engage with NYC's vibrant art scene.
            </p>
          </div>
        </section>

        {/* Mission */}
        <section className="py-20">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="bg-white rounded-2xl p-12 border border-gray-200/50">
              <h2 className="text-4xl font-bold text-gray-900 mb-6">Our Mission</h2>
              <p className="text-xl text-gray-600 leading-relaxed">
                Flaner was founded with a simple belief: discovering art shouldn't be complicated. We built a platform that connects art lovers, collectors, and investors with the most compelling galleries and artists in New York City.
              </p>
            </div>
          </div>
        </section>

        {/* Values */}
        <section className="py-20">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <h2 className="text-4xl font-bold text-gray-900 text-center mb-16">Our Values</h2>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
              {values.map((value, i) => (
                <FeatureCard key={i} {...value} />
              ))}
            </div>
          </div>
        </section>

        {/* CTA */}
        <section className="py-20">
          <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center space-y-6">
            <h2 className="text-4xl font-bold text-gray-900">Join Our Community</h2>
            <p className="text-xl text-gray-600">
              Start exploring the NYC art scene today.
            </p>
            <a href="/galleries" className="inline-flex items-center justify-center gap-2 bg-gradient-to-r from-indigo-600 to-purple-600 text-white px-8 py-4 rounded-xl font-semibold hover:shadow-lg transition-all hover:scale-105">
              Explore Now
            </a>
          </div>
        </section>
      </main>

      <Footer />
    </>
  );
}
