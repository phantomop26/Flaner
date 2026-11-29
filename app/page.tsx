'use client';

import Navbar from '@/components/Navbar';
import Hero from '@/components/Hero';
import FeatureCarousel from '@/components/FeatureCarousel';
import Footer from '@/components/Footer';

export default function Home() {
  return (
    <>
      <Navbar />
      
      {/* Hero Section */}
      <Hero />

      {/* Features Carousel Section */}
      <FeatureCarousel />

      {/* CTA Section */}
      <section className="bg-neutral-50 py-20 px-6 border-t border-neutral-200">
        <div className="max-w-4xl mx-auto text-center space-y-8">
          <div className="space-y-4">
            <h2 className="text-28 font-medium text-neutral-900">
              Ready to explore NYC's art scene?
            </h2>
            <p className="text-16 text-neutral-600 max-w-2xl mx-auto">
              Join thousands of collectors, investors, and art enthusiasts discovering the city's finest galleries.
            </p>
          </div>
          <div className="flex flex-col sm:flex-row gap-4 justify-center pt-4">
            <a
              href="/auth/signup"
              style={{
                backgroundColor: '#0F0F0F',
                color: '#FFFFFF',
              }}
              className="inline-flex items-center justify-center gap-2 px-8 py-3 hover:opacity-90 transition-opacity font-medium text-16"
            >
              Create account
              <svg className="w-4 h-4" fill="none" stroke="currentColor" strokeWidth="1.5" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" d="M13.5 4.5L21 12m0 0l-7.5 7.5M21 12H3" />
              </svg>
            </a>
            <a
              href="/galleries"
              style={{
                backgroundColor: '#FFFFFF',
                color: '#0F0F0F',
                border: '1px solid #0F0F0F',
              }}
              className="inline-flex items-center justify-center gap-2 px-8 py-3 hover:bg-neutral-100 transition-colors font-medium text-16"
            >
              Browse galleries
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
