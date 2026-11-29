'use client';

import Navbar from '@/components/Navbar';
import Footer from '@/components/Footer';
import React from 'react';

export default function ArtistDetailPage({ params }: { params: Promise<{ id: string }> }) {
  const [id, setId] = React.useState<string>('');

  React.useEffect(() => {
    params.then(p => setId(p.id));
  }, [params]);

  const artist = {
    id: id,
    name: 'David Hockney',
    specialty: 'Painting & Photography',
    bio: 'British-American artist renowned for vibrant landscapes and innovative approaches to contemporary art.',
  };

  return (
    <>
      <Navbar />
      <main className="bg-white min-h-screen">
        {/* Header Section */}
        <section className="border-b border-neutral-200 py-20 px-6">
          <div className="max-w-7xl mx-auto">
            <h1 className="text-32 font-medium text-neutral-900 mb-4">{artist.name}</h1>
            <p className="text-16 text-neutral-600 mb-6">{artist.specialty}</p>
            <p className="text-16 text-neutral-600 max-w-2xl leading-relaxed">{artist.bio}</p>
          </div>
        </section>
      </main>
      <Footer />
    </>
  );
}
