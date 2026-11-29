'use client';

import Link from 'next/link';

export default function Home() {
  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-50 to-slate-100">
      {/* Navigation */}
      <nav className="bg-white shadow-sm sticky top-0 z-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex justify-between items-center h-16">
            <div className="text-2xl font-bold text-indigo-600">Flaner</div>
            <div className="flex gap-4">
              <Link
                href="/galleries"
                className="text-gray-600 hover:text-gray-900 font-medium"
              >
                Galleries
              </Link>
              <Link
                href="/map"
                className="text-gray-600 hover:text-gray-900 font-medium"
              >
                Map
              </Link>
              <Link
                href="/auth/login"
                className="bg-indigo-600 text-white px-4 py-2 rounded-lg hover:bg-indigo-700 font-medium"
              >
                Sign In
              </Link>
            </div>
          </div>
        </div>
      </nav>

      {/* Hero Section */}
      <main className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-20">
        <div className="text-center mb-12">
          <h1 className="text-5xl font-bold text-gray-900 mb-6">
            Discover NYC's Art Scene
          </h1>
          <p className="text-xl text-gray-600 mb-8 max-w-2xl mx-auto">
            Explore galleries, discover artists, and unlock investment opportunities in one centralized platform
          </p>
          <div className="flex gap-4 justify-center">
            <Link
              href="/galleries"
              className="bg-indigo-600 text-white px-8 py-3 rounded-lg hover:bg-indigo-700 font-semibold text-lg"
            >
              Explore Galleries
            </Link>
            <Link
              href="/map"
              className="bg-white border-2 border-indigo-600 text-indigo-600 px-8 py-3 rounded-lg hover:bg-indigo-50 font-semibold text-lg"
            >
              View Map
            </Link>
          </div>
        </div>

        {/* Features Grid */}
        <div className="grid md:grid-cols-3 gap-8 mt-16">
          <div className="bg-white p-6 rounded-lg shadow-md">
            <div className="text-3xl mb-4">🎨</div>
            <h3 className="text-lg font-semibold text-gray-900 mb-2">Gallery Discovery</h3>
            <p className="text-gray-600">
              Find galleries by location, style, and specialty. Connect with featured artists.
            </p>
          </div>
          <div className="bg-white p-6 rounded-lg shadow-md">
            <div className="text-3xl mb-4">🗺️</div>
            <h3 className="text-lg font-semibold text-gray-900 mb-2">Interactive Map</h3>
            <p className="text-gray-600">
              Explore NYC galleries on a visual map. Find exhibitions and events near you.
            </p>
          </div>
          <div className="bg-white p-6 rounded-lg shadow-md">
            <div className="text-3xl mb-4">💡</div>
            <h3 className="text-lg font-semibold text-gray-900 mb-2">Smart Recommendations</h3>
            <p className="text-gray-600">
              Get personalized gallery suggestions based on your preferences.
            </p>
          </div>
        </div>

        {/* CTA Section */}
        <div className="bg-indigo-600 text-white rounded-lg p-12 mt-16 text-center">
          <h2 className="text-3xl font-bold mb-4">Ready to Explore?</h2>
          <p className="mb-6 text-lg">Sign up to get personalized recommendations and track your favorite galleries.</p>
          <Link
            href="/auth/signup"
            className="bg-white text-indigo-600 px-8 py-3 rounded-lg hover:bg-gray-100 font-semibold inline-block"
          >
            Create Your Account
          </Link>
        </div>
      </main>
    </div>
  );
}
