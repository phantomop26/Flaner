'use client';

import Navbar from '@/components/Navbar';
import Footer from '@/components/Footer';
import Button from '@/components/Button';

export default function ArtistDetailPage({ params }: { params: { id: string } }) {
  const artist = {
    id: params.id,
    name: 'David Hockney',
    specialty: 'Painting & Photography',
    bio: 'British-American artist renowned for vibrant landscapes.',
  };

  return (
    <>
      <Navbar />
      <main className="bg-gradient-to-br from-slate-50 to-slate-100 min-h-screen">
        <section className="bg-gradient-to-br from-purple-600 to-pink-600 text-white py-20">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <h1 className="text-5xl font-bold mb-4">{artist.name}</h1>
            <p className="text-xl text-purple-100">{artist.specialty}</p>
            <p className="text-purple-100 max-w-2xl leading-relaxed mt-4">{artist.bio}</p>
          </div>
        </section>
      </main>
      <Footer />
    </>
  );
}
