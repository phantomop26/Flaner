'use client';

import { useState, useEffect } from 'react';

interface StatItem {
  number: number;
  label: string;
  suffix?: string;
}

const stats: StatItem[] = [
  { number: 150, label: 'Galleries', suffix: '+' },
  { number: 2500, label: 'Artists', suffix: '+' },
  { number: 5000, label: 'Artworks', suffix: '+' },
  { number: 10000, label: 'Members', suffix: '+' },
];

function AnimatedCounter({ number, duration = 2000 }: { number: number; duration?: number }) {
  const [count, setCount] = useState(0);

  useEffect(() => {
    let startTime: number;
    let animationId: number;

    const animate = (currentTime: number) => {
      if (!startTime) startTime = currentTime;
      const elapsed = currentTime - startTime;
      const progress = Math.min(elapsed / duration, 1);

      setCount(Math.floor(number * progress));

      if (progress < 1) {
        animationId = requestAnimationFrame(animate);
      } else {
        setCount(number);
      }
    };

    animationId = requestAnimationFrame(animate);

    return () => cancelAnimationFrame(animationId);
  }, [number, duration]);

  return <span>{count}</span>;
}

export default function StatsSection() {
  return (
    <div className="bg-neutral-50 py-20 px-6 border-y border-neutral-200">
      <div className="max-w-7xl mx-auto">
        {/* Header */}
        <div className="text-center space-y-4 mb-16">
          <h2 className="text-28 font-medium text-neutral-900">By the numbers</h2>
          <p className="text-16 text-neutral-600 max-w-2xl mx-auto">
            Trusted by thousands of collectors and art enthusiasts across NYC.
          </p>
        </div>

        {/* Stats Grid */}
        <div className="grid grid-cols-2 lg:grid-cols-4 gap-8">
          {stats.map((stat, index) => (
            <div key={index} className="text-center space-y-3 p-6 border border-neutral-200 hover:border-neutral-900 bg-white transition-all duration-300">
              <div className="text-28 lg:text-32 font-medium text-neutral-900">
                <AnimatedCounter number={stat.number} />
                {stat.suffix && <span className="text-20 lg:text-24">{stat.suffix}</span>}
              </div>
              <p className="text-14 text-neutral-600 font-medium">{stat.label}</p>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
