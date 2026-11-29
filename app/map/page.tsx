'use client';

import Navbar from '@/components/Navbar';
import Footer from '@/components/Footer';

export default function MapPage() {
  return (
    <>
      <Navbar />

      <main className="bg-white min-h-screen">
        {/* Hero */}
        <section className="border-b border-neutral-200 py-20 px-6">
          <div className="max-w-7xl mx-auto">
            <h1 className="text-32 font-medium text-neutral-900 mb-6">NYC galleries map</h1>
            <p className="text-16 text-neutral-600 max-w-2xl">
              Explore galleries, exhibitions, and art events across New York City in one interactive view.
            </p>
          </div>
        </section>

        {/* Map Placeholder */}
        <section className="py-20 px-6">
          <div className="max-w-7xl mx-auto">
            <div className="border border-neutral-200 overflow-hidden">
              {/* Map Container */}
              <div className="bg-neutral-50 h-96 sm:h-[500px] flex items-center justify-center relative">
                <div className="text-center space-y-6">
                  <h2 className="text-24 font-medium text-neutral-900">Interactive map coming soon</h2>
                  <p className="text-16 text-neutral-600 max-w-2xl mx-auto">
                    Discover galleries by location, view real-time exhibitions, check hours, and get personalized recommendations.
                  </p>
                </div>
              </div>

              {/* Map Info */}
              <div className="p-8 space-y-6">
                <div>
                  <h3 className="text-20 font-medium text-neutral-900 mb-6">Map features</h3>
                  <div className="space-y-6">
                    {[
                      { title: 'Real-time gallery locations', desc: 'Find galleries near you with precise addresses' },
                      { title: 'Live exhibition schedule', desc: 'See current and upcoming exhibitions' },
                      { title: 'Gallery hours', desc: 'Check opening hours and special events' },
                      { title: 'Art style filters', desc: 'Filter by contemporary, photography, sculpture, and more' },
                      { title: 'Ratings & reviews', desc: 'Read what collectors think about galleries' },
                      { title: 'Mobile optimized', desc: 'Perfect for exploring galleries on the go' },
                    ].map((feature, i) => (
                      <div key={i} className="border-b border-neutral-200 pb-4 last:border-0">
                        <h4 className="font-medium text-neutral-900 mb-2">{feature.title}</h4>
                        <p className="text-16 text-neutral-600">{feature.desc}</p>
                      </div>
                    ))}
                  </div>
                </div>

                {/* CTA */}
                <div className="border-t border-neutral-200 pt-8">
                  <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-6">
                    <div>
                      <h3 className="text-18 font-medium text-neutral-900 mb-1">Ready to explore?</h3>
                      <p className="text-16 text-neutral-600">Start discovering galleries in your neighborhood</p>
                    </div>
                    <a
                      href="/galleries"
                      style={{
                        backgroundColor: '#0F0F0F',
                        color: '#FFFFFF',
                      }}
                      className="inline-flex items-center justify-center px-6 py-3 font-medium text-16 hover:opacity-90 transition-opacity whitespace-nowrap"
                    >
                      Browse galleries
                    </a>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </section>
      </main>

      <Footer />
    </>
  );
}
