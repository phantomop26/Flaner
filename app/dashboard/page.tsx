'use client';

import Navbar from '@/components/Navbar';
import Footer from '@/components/Footer';

export default function DashboardPage() {
  const stats = [
    { label: 'Saved galleries', value: '24' },
    { label: 'Visited', value: '12' },
    { label: 'Following artists', value: '8' },
    { label: 'Portfolio value', value: '$45K' },
  ];

  return (
    <>
      <Navbar />
      <main className="bg-white min-h-screen py-12 px-6">
        <div className="max-w-7xl mx-auto">
          <div className="border-b border-neutral-200 pb-8 mb-12">
            <h1 className="text-32 font-medium text-neutral-900 mb-2">My dashboard</h1>
            <p className="text-16 text-neutral-600">Track your gallery activity and portfolio</p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-12">
            {stats.map((stat, i) => (
              <div key={i} className="border border-neutral-200 p-6">
                <p className="text-14 text-neutral-400 mb-2">{stat.label}</p>
                <p className="text-28 font-medium text-neutral-900">{stat.value}</p>
              </div>
            ))}
          </div>

          <div className="border border-neutral-200 p-8">
            <h2 className="text-20 font-medium text-neutral-900 mb-4">Saved galleries</h2>
            <p className="text-16 text-neutral-600">Your saved galleries will appear here</p>
          </div>
        </div>
      </main>
      <Footer />
    </>
  );
}
