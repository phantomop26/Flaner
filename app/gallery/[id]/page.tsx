'use client';

import Navbar from '@/components/Navbar';
import Footer from '@/components/Footer';
import Button from '@/components/Button';

export default function GalleryDetailPage({ params }: { params: { id: string } }) {
  const [isSaved, setIsSaved] = React.useState(false);

  const gallery = {
    id: params.id,
    name: 'Gagosian Gallery',
    location: 'Manhattan, Chelsea',
    rating: 4.9,
    reviews: 156,
    description: 'Premier contemporary art gallery featuring world-class artists.',
    longDescription: 'Gagosian is one of the most prestigious contemporary art galleries in the world. With locations in major cities worldwide.',
    website: 'www.gagosian.com',
    email: 'info@gagosian.com',
    phone: '+1 (212) 741-1111',
  };

  return (
    <>
      <Navbar />
      <main className="bg-gradient-to-br from-slate-50 to-slate-100 min-h-screen">
        <section className="bg-gradient-to-br from-indigo-600 to-purple-600 text-white py-20">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="flex justify-between items-start">
              <div>
                <h1 className="text-5xl font-bold mb-4">{gallery.name}</h1>
                <p className="text-xl text-indigo-100">{gallery.location}</p>
              </div>
              <button
                onClick={() => setIsSaved(!isSaved)}
                className="p-3 bg-white/20 hover:bg-white/30 rounded-lg transition-all"
              >
                <svg className={`w-6 h-6 ${isSaved ? 'fill-current' : ''}`} fill={isSaved ? 'currentColor' : 'none'} stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4.318 6.318a4.5 4.5 0 000 6.364L12 20.364l7.682-7.682a4.5 4.5 0 00-6.364-6.364L12 7.636l-1.318-1.318a4.5 4.5 0 00-6.364 0z" />
                </svg>
              </button>
            </div>
          </div>
        </section>
        <section className="py-12">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="bg-white rounded-2xl p-8 border border-gray-200/50">
              <h2 className="text-2xl font-bold mb-4">About</h2>
              <p className="text-gray-600 leading-relaxed">{gallery.longDescription}</p>
            </div>
          </div>
        </section>
      </main>
      <Footer />
    </>
  );
}

import React from 'react';
