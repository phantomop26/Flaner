'use client';

interface FeatureCardProps {
  icon: React.ReactNode;
  title: string;
  description: string;
  gradient: string;
}

export default function FeatureCard({ icon, title, description, gradient }: FeatureCardProps) {
  return (
    <div className="group relative h-full">
      {/* Background Gradient */}
      <div className={`absolute inset-0 bg-gradient-to-br ${gradient} rounded-2xl opacity-0 group-hover:opacity-10 transition-opacity duration-300`} />

      {/* Card */}
      <div className="relative h-full border border-gray-200/50 rounded-2xl p-8 backdrop-blur-sm bg-white/50 hover:bg-white/80 transition-all duration-300 group-hover:border-indigo-200/50">
        {/* Icon */}
        <div className={`w-12 h-12 rounded-xl bg-gradient-to-br ${gradient} flex items-center justify-center text-white text-2xl mb-4 group-hover:scale-110 group-hover:shadow-lg transition-all`}>
          {icon}
        </div>

        {/* Content */}
        <h3 className="text-lg font-semibold text-gray-900 mb-3">{title}</h3>
        <p className="text-gray-600 leading-relaxed">{description}</p>

        {/* Arrow */}
        <div className="mt-6 flex items-center text-indigo-600 font-medium text-sm group-hover:translate-x-2 transition-transform">
          Learn more
          <svg className="w-4 h-4 ml-2" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13 7l5 5m0 0l-5 5m5-5H6" />
          </svg>
        </div>
      </div>
    </div>
  );
}
