'use client';

import Navbar from '@/components/Navbar';
import Footer from '@/components/Footer';

export default function MapPage() {
  return (
    <>
      <Navbar />

      <main className="bg-gradient-to-br from-slate-50 to-slate-100 min-h-screen">
        {/* Hero */}
        <section className="bg-gradient-to-br from-purple-600 to-pink-600 text-white py-20">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <h1 className="text-5xl sm:text-6xl font-bold mb-6">NYC Galleries Map</h1>
            <p className="text-xl text-purple-100 max-w-2xl">
              Explore galleries, exhibitions, and art events across New York City in one interactive view.
            </p>
          </div>
        </section>

        {/* Map Placeholder */}
        <section className="py-20">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="bg-white rounded-2xl border border-gray-200/50 overflow-hidden shadow-lg">
              {/* Map Container */}
              <div className="bg-gradient-to-br from-purple-100 to-pink-100 h-96 sm:h-[500px] flex items-center justify-center relative">
                <div className="text-center space-y-6">
                  <div className="text-6xl">🗺️</div>
                  <h2 className="text-3xl font-bold text-gray-900">Interactive Map Coming Soon</h2>
                  <p className="text-gray-600 text-lg max-w-2xl mx-auto">
                    Discover galleries by location, view real-time exhibitions, check hours, and get personalized recommendations.
                  </p>
                  
                  {/* Features Grid */}
                  <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 mt-8 max-w-3xl mx-auto">
                    <div className="bg-white rounded-lg p-4 border border-gray-200">
                      <div className="text-2xl mb-2">📍</div>
                      <p className="font-semibold text-gray-900">Real-time Locations</p>
                    </div>
                    <div className="bg-white rounded-lg p-4 border border-gray-200">
                      <div className="text-2xl mb-2">📅</div>
                      <p className="font-semibold text-gray-900">Upcoming Events</p>
                    </div>
                    <div className="bg-white rounded-lg p-4 border border-gray-200">
                      <div className="text-2xl mb-2">⭐</div>
                      <p className="font-semibold text-gray-900">Top Rated</p>
                    </div>
                  </div>
                </div>
              </div>

              {/* Map Info */}
              <div className="p-8 space-y-6">
                <div>
                  <h3 className="text-2xl font-bold text-gray-900 mb-4">Map Features</h3>
                  <ul className="space-y-3">
                    {[
                      { icon: '📍', title: 'Real-time Gallery Locations', desc: 'Find galleries near you with precise addresses' },
                      { icon: '📅', title: 'Live Exhibition Schedule', desc: 'See current and upcoming exhibitions' },
                      { icon: '⏰', title: 'Gallery Hours', desc: 'Check opening hours and special events' },
                      { icon: '🎨', title: 'Art Style Filters', desc: 'Filter by contemporary, photography, sculpture, etc.' },
                      { icon: '⭐', title: 'Ratings & Reviews', desc: 'Read what collectors think about galleries' },
                      { icon: '📱', title: 'Mobile Optimized', desc: 'Perfect for exploring galleries on the go' },
                    ].map((feature, i) => (
                      <li key={i} className="flex gap-4">
                        <span className="text-2xl">{feature.icon}</span>
                        <div>
                          <h4 className="font-semibold text-gray-900">{feature.title}</h4>
                          <p className="text-gray-600">{feature.desc}</p>
                        </div>
                      </li>
                    ))}
                  </ul>
                </div>

                {/* CTA */}
                <div className="bg-gradient-to-r from-purple-600 to-pink-600 text-white rounded-xl p-6 flex items-center justify-between">
                  <div>
                    <h3 className="text-xl font-bold mb-1">Ready to Explore?</h3>
                    <p className="text-purple-100">Start discovering galleries in your neighborhood now</p>
                  </div>
                  <a href="/galleries" className="px-6 py-3 bg-white text-purple-600 rounded-lg font-semibold hover:bg-gray-100 transition-all whitespace-nowrap">
                    Browse Galleries
                  </a>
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
