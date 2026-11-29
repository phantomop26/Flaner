'use client';

import Navbar from '@/components/Navbar';
import Hero from '@/components/Hero';
import FeatureCard from '@/components/FeatureCard';
import Footer from '@/components/Footer';

export default function Home() {
  const features = [
    {
      icon: '🎨',
      title: 'Gallery Discovery',
      description: 'Find galleries by location, style, and specialty. Connect with featured artists and explore curated collections.',
    },
    {
      icon: '🗺️',
      title: 'Interactive Map',
      description: 'Explore NYC galleries on a visual map. Find exhibitions and events near you in real-time.',
    },
    {
      icon: '💡',
      title: 'Smart Recommendations',
      description: 'Get personalized gallery suggestions based on your preferences and browsing history.',
    },
    {
      icon: '📊',
      title: 'Investment Insights',
      description: 'Track art market trends and discover investment opportunities with detailed analytics.',
    },
    {
      icon: '👥',
      title: 'Artist Network',
      description: 'Connect with emerging artists and collectors. Build your professional art network.',
    },
    {
      icon: '📱',
      title: 'Save & Share',
      description: 'Bookmark your favorites and share discoveries with friends seamlessly.',
    },
  ];

  return (
    <>
      <Navbar />
      
      {/* Hero Section */}
      <Hero />

      {/* Features Section */}
      <section className="bg-white py-20 sm:py-32 border-b border-neutral-200">
        <div className="max-w-7xl mx-auto px-6">
          <div className="text-center space-y-6 mb-16">
            <h2 className="text-32 font-medium text-neutral-900">
              Powerful features for art lovers
            </h2>
            <p className="text-16 text-neutral-600 max-w-2xl mx-auto">
              Everything you need to discover, explore, and invest in the NYC art scene.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {features.map((feature, i) => (
              <FeatureCard key={i} {...feature} />
            ))}
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="bg-white py-20 sm:py-32 border-b border-neutral-200">
        <div className="max-w-4xl mx-auto px-6 text-center space-y-8">
          <h2 className="text-32 font-medium text-neutral-900">
            Ready to explore NYC's art scene?
          </h2>
          <p className="text-16 text-neutral-600 max-w-2xl mx-auto">
            Join thousands of collectors, investors, and art enthusiasts discovering the city's finest galleries.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center pt-4">
            <a
              href="/auth/signup"
              className="inline-flex items-center justify-center gap-2 bg-neutral-900 text-white px-8 py-3 hover:bg-neutral-800 transition-colors font-medium text-16"
            >
              Create Your Account
              <svg className="w-4 h-4" fill="none" stroke="currentColor" strokeWidth="1.5" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" d="M13.5 4.5L21 12m0 0l-7.5 7.5M21 12H3" />
              </svg>
            </a>
            <a
              href="/galleries"
              className="inline-flex items-center justify-center gap-2 border border-neutral-900 text-neutral-900 px-8 py-3 hover:bg-neutral-50 transition-colors font-medium text-16"
            >
              Browse Galleries
              <svg className="w-4 h-4" fill="none" stroke="currentColor" strokeWidth="1.5" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" d="M13.5 4.5L21 12m0 0l-7.5 7.5M21 12H3" />
              </svg>
            </a>
          </div>
        </div>
      </section>

      <Footer />
    </>
  );
}
