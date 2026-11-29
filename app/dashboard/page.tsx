'use client';

import Navbar from '@/components/Navbar';
import Footer from '@/components/Footer';
import Button from '@/components/Button';

export default function DashboardPage() {
  const stats = [
    { label: 'Saved Galleries', value: '24', icon: '❤️' },
    { label: 'Visited', value: '12', icon: '👁️' },
    { label: 'Following Artists', value: '8', icon: '👥' },
    { label: 'Portfolio Value', value: '$45K', icon: '💰' },
  ];

  return (
    <>
      <Navbar />
      <main className="bg-gradient-to-br from-slate-50 to-slate-100 min-h-screen py-12">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="bg-white rounded-2xl p-8 border border-gray-200/50 mb-8">
            <h1 className="text-3xl font-bold text-gray-900 mb-6">My Dashboard</h1>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-8">
            {stats.map((stat, i) => (
              <div key={i} className="bg-white rounded-2xl p-6 border border-gray-200/50">
                <div className="text-3xl mb-2">{stat.icon}</div>
                <p className="text-gray-600 text-sm mb-1">{stat.label}</p>
                <p className="text-3xl font-bold text-gray-900">{stat.value}</p>
              </div>
            ))}
          </div>

          <div className="bg-white rounded-2xl p-8 border border-gray-200/50">
            <h2 className="text-2xl font-bold text-gray-900 mb-6">Saved Galleries</h2>
            <p className="text-gray-600">Your saved galleries will appear here</p>
          </div>
        </div>
      </main>
      <Footer />
    </>
  );
}
