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
      gradient: 'from-indigo-600 to-purple-600',
    },
    {
      icon: '🗺️',
      title: 'Interactive Map',
      description: 'Explore NYC galleries on a visual map. Find exhibitions and events near you in real-time.',
      gradient: 'from-purple-600 to-pink-600',
    },
    {
      icon: '💡',
      title: 'Smart Recommendations',
      description: 'Get personalized gallery suggestions based on your preferences and browsing history.',
      gradient: 'from-pink-600 to-red-600',
    },
    {
      icon: '📊',
      title: 'Investment Insights',
      description: 'Track art market trends and discover investment opportunities with detailed analytics.',
      gradient: 'from-emerald-600 to-teal-600',
    },
    {
      icon: '👥',
      title: 'Artist Network',
      description: 'Connect with emerging artists and collectors. Build your professional art network.',
      gradient: 'from-cyan-600 to-blue-600',
    },
    {
      icon: '📱',
      title: 'Save & Share',
      description: 'Bookmark your favorites and share discoveries with friends seamlessly.',
      gradient: 'from-blue-600 to-indigo-600',
    },
  ];

  return (
    <>
      <Navbar />
      
      {/* Hero Section */}
      <Hero />

      {/* Features Section */}
      <section className="bg-white py-20 sm:py-32">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center space-y-6 mb-16">
            <h2 className="text-4xl sm:text-5xl font-bold text-gray-900">
              Powerful Features for <span className="bg-gradient-to-r from-indigo-600 to-purple-600 bg-clip-text text-transparent">Art Lovers</span>
            </h2>
            <p className="text-xl text-gray-600 max-w-2xl mx-auto">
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
      <section className="relative overflow-hidden py-20 sm:py-32">
        {/* Background */}
        <div className="absolute inset-0 bg-gradient-to-br from-indigo-600 via-purple-600 to-pink-600">
          <div className="absolute inset-0 opacity-20">
            <div className="absolute top-0 left-1/4 w-96 h-96 bg-white rounded-full blur-3xl" />
            <div className="absolute bottom-0 right-1/4 w-96 h-96 bg-white rounded-full blur-3xl" />
          </div>
        </div>

        {/* Content */}
        <div className="relative max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center space-y-8">
          <h2 className="text-4xl sm:text-5xl font-bold text-white">
            Ready to Explore NYC's Art Scene?
          </h2>
          <p className="text-xl text-indigo-100 max-w-2xl mx-auto">
            Join thousands of collectors, investors, and art enthusiasts discovering the city's finest galleries.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center pt-4">
            <a
              href="/auth/signup"
              className="inline-flex items-center justify-center gap-2 bg-white text-indigo-600 px-8 py-4 rounded-xl font-semibold hover:shadow-lg transition-all hover:scale-105 group"
            >
              Create Your Account
              <svg className="w-5 h-5 group-hover:translate-x-1 transition-transform" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13 7l5 5m0 0l-5 5m5-5H6" />
              </svg>
            </a>
            <a
              href="/galleries"
              className="inline-flex items-center justify-center gap-2 bg-white/20 text-white border-2 border-white px-8 py-4 rounded-xl font-semibold hover:bg-white/30 transition-all"
            >
              Browse Galleries
            </a>
          </div>
        </div>
      </section>

      <Footer />
    </>
  );
}
