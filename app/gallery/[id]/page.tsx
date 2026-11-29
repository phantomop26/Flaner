'use client';

import React, { useState } from 'react';
import Navbar from '@/components/Navbar';
import Footer from '@/components/Footer';

export default function GalleryDetailPage({ params }: { params: Promise<{ id: string }> }) {
  const [isSaved, setIsSaved] = useState(false);
  const [id, setId] = React.useState<string>('');

  React.useEffect(() => {
    params.then(p => setId(p.id));
  }, [params]);

  const gallery = {
    id: id,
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
      <main className="bg-white min-h-screen">
        {/* Header Section */}
        <section className="border-b border-neutral-200 py-20 px-6">
          <div className="max-w-7xl mx-auto">
            <div className="flex justify-between items-start gap-6">
              <div>
                <h1 className="text-32 font-medium text-neutral-900 mb-4">{gallery.name}</h1>
                <p className="text-16 text-neutral-600">{gallery.location}</p>
              </div>
              <button
                onClick={() => setIsSaved(!isSaved)}
                className="p-3 border border-neutral-200 hover:border-neutral-900 text-neutral-600 hover:text-neutral-900 transition-colors"
                aria-label={isSaved ? 'Remove from saved' : 'Save gallery'}
              >
                <svg
                  className={`w-6 h-6 ${isSaved ? 'fill-current' : ''}`}
                  fill={isSaved ? 'currentColor' : 'none'}
                  stroke="currentColor"
                  strokeWidth="1.5"
                  viewBox="0 0 24 24"
                >
                  <path strokeLinecap="round" strokeLinejoin="round" d="M4.318 6.318a4.5 4.5 0 000 6.364L12 20.364l7.682-7.682a4.5 4.5 0 00-6.364-6.364L12 7.636l-1.318-1.318a4.5 4.5 0 00-6.364 0z" />
                </svg>
              </button>
            </div>
          </div>
        </section>

        {/* About Section */}
        <section className="py-12 px-6 border-b border-neutral-200">
          <div className="max-w-7xl mx-auto">
            <div className="space-y-6">
              <h2 className="text-20 font-medium text-neutral-900">About</h2>
              <p className="text-16 text-neutral-600 leading-relaxed max-w-3xl">{gallery.longDescription}</p>
            </div>
          </div>
        </section>

        {/* Contact Section */}
        <section className="py-12 px-6">
          <div className="max-w-7xl mx-auto">
            <div className="space-y-6">
              <h2 className="text-20 font-medium text-neutral-900">Contact</h2>
              <div className="space-y-4">
                <div>
                  <p className="text-14 text-neutral-400">Website</p>
                  <p className="text-16 text-neutral-900">{gallery.website}</p>
                </div>
                <div>
                  <p className="text-14 text-neutral-400">Email</p>
                  <p className="text-16 text-neutral-900">{gallery.email}</p>
                </div>
                <div>
                  <p className="text-14 text-neutral-400">Phone</p>
                  <p className="text-16 text-neutral-900">{gallery.phone}</p>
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
