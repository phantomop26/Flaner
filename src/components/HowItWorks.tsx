'use client';

const steps = [
  {
    number: '01',
    title: 'Create your profile',
    description: 'Sign up and tell us about your art preferences, budget, and interests.',
  },
  {
    number: '02',
    title: 'Discover galleries',
    description: 'Browse our curated gallery directory or use our smart recommendation engine.',
  },
  {
    number: '03',
    title: 'Explore artworks',
    description: 'View artist portfolios, upcoming exhibitions, and historical auction data.',
  },
  {
    number: '04',
    title: 'Save & connect',
    description: 'Bookmark your favorites and connect directly with galleries and artists.',
  },
];

export default function HowItWorks() {
  return (
    <div className="bg-neutral-50 py-20 px-6 border-y border-neutral-200">
      <div className="max-w-7xl mx-auto">
        {/* Header */}
        <div className="text-center space-y-4 mb-16">
          <h2 className="text-28 font-medium text-neutral-900">How it works</h2>
          <p className="text-16 text-neutral-600 max-w-2xl mx-auto">
            Get started in just 4 simple steps. No credit card required.
          </p>
        </div>

        {/* Steps */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
          {steps.map((step, index) => (
            <div key={index} className="relative">
              {/* Step Card */}
              <div className="border border-neutral-200 hover:border-neutral-900 bg-white p-6 h-full transition-all duration-300 group">
                {/* Number Badge */}
                <div className="inline-flex items-center justify-center w-12 h-12 bg-neutral-900 text-white rounded-full mb-4 group-hover:scale-110 transition-transform duration-300">
                  <span className="text-14 font-semibold">{step.number}</span>
                </div>

                {/* Content */}
                <div className="space-y-3">
                  <h3 className="text-16 font-medium text-neutral-900">{step.title}</h3>
                  <p className="text-14 text-neutral-600 leading-relaxed">{step.description}</p>
                </div>
              </div>

              {/* Connector Line (for desktop) */}
              {index < steps.length - 1 && (
                <div className="hidden lg:block absolute top-16 -right-6 w-12 border-t border-neutral-300">
                  <svg className="w-4 h-4 text-neutral-300 absolute -right-5 -top-2" fill="currentColor" viewBox="0 0 20 20">
                    <path fillRule="evenodd" d="M7.293 14.707a1 1 0 010-1.414L10.586 10 7.293 6.707a1 1 0 011.414-1.414l4 4a1 1 0 010 1.414l-4 4a1 1 0 01-1.414 0z" clipRule="evenodd" />
                  </svg>
                </div>
              )}
            </div>
          ))}
        </div>

        {/* CTA */}
        <div className="mt-16 text-center">
          <a
            href="/auth/signup"
            className="inline-flex items-center justify-center gap-2 px-8 py-3 bg-neutral-900 text-white font-medium text-16 hover:bg-neutral-800 transition-all duration-300 group"
          >
            Get started now
            <svg className="w-4 h-4 group-hover:translate-x-1 transition-transform" fill="none" stroke="currentColor" strokeWidth="1.5" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" d="M13.5 4.5L21 12m0 0l-7.5 7.5M21 12H3" />
            </svg>
          </a>
        </div>
      </div>
    </div>
  );
}
