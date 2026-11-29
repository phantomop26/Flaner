'use client';

import Link from 'next/link';

export default function MapPage() {
  return (
    <div className="min-h-screen bg-gray-50">
      {/* Header */}
      <nav className="bg-white shadow-sm sticky top-0 z-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex justify-between items-center h-16">
            <Link href="/" className="text-2xl font-bold text-indigo-600">
              Flaner
            </Link>
            <div className="flex gap-4">
              <Link href="/" className="text-gray-600 hover:text-gray-900">Home</Link>
              <Link href="/galleries" className="text-gray-600 hover:text-gray-900">Galleries</Link>
              <Link href="/auth/login" className="bg-indigo-600 text-white px-4 py-2 rounded">Sign In</Link>
            </div>
          </div>
        </div>
      </nav>

      <main className="max-w-7xl mx-auto px-4 py-12">
        <h1 className="text-4xl font-bold mb-4">NYC Galleries Map</h1>
        <p className="text-gray-600 mb-8">Interactive map of galleries, exhibitions, and events coming soon.</p>
        
        <div className="bg-white rounded-lg shadow-md p-12 text-center">
          <div className="text-6xl mb-4">🗺️</div>
          <p className="text-xl text-gray-600 mb-6">
            The interactive Mapbox map is under development.
          </p>
          <p className="text-gray-500 mb-6">
            Features include: real-time gallery locations, upcoming exhibitions, gallery hours, and personalized recommendations.
          </p>
          <Link
            href="/galleries"
            className="inline-block bg-indigo-600 text-white px-6 py-3 rounded-lg hover:bg-indigo-700"
          >
            View Gallery Directory
          </Link>
        </div>
      </main>
    </div>
  );
}
