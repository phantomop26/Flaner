'use client';

interface FeatureCardProps {
  icon: React.ReactNode;
  title: string;
  description: string;
}

export default function FeatureCard({ icon, title, description }: FeatureCardProps) {
  return (
    <div className="group border border-neutral-200 p-8 hover:border-neutral-900 transition-colors">
      {/* Icon */}
      <div className="text-4xl mb-4">
        {icon}
      </div>

      {/* Content */}
      <h3 className="text-18 font-medium text-neutral-900 mb-3">{title}</h3>
      <p className="text-14 text-neutral-600 leading-relaxed mb-6">{description}</p>

      {/* Arrow */}
      <div className="flex items-center text-neutral-900 font-medium text-14 group-hover:translate-x-1 transition-transform opacity-0 group-hover:opacity-100">
        Learn more
        <svg className="w-4 h-4 ml-2" fill="none" stroke="currentColor" strokeWidth="1.5" viewBox="0 0 24 24">
          <path strokeLinecap="round" strokeLinejoin="round" d="M13.5 4.5L21 12m0 0l-7.5 7.5M21 12H3" />
        </svg>
      </div>
    </div>
  );
}
