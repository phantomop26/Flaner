'use client';

export default function CTASection() {
  return (
    <div className="bg-neutral-900 text-white py-20 px-6">
      <div className="max-w-4xl mx-auto text-center space-y-8">
        {/* Main CTA */}
        <div className="space-y-6">
          <h2 className="text-28 lg:text-32 font-medium leading-tight">
            Ready to discover your next favorite gallery?
          </h2>
          <p className="text-16 text-neutral-300 max-w-2xl mx-auto">
            Join thousands of collectors, investors, and art enthusiasts exploring NYC's vibrant art scene. Start free today.
          </p>
        </div>

        {/* CTA Buttons */}
        <div className="flex flex-col sm:flex-row gap-4 justify-center pt-4">
          <a
            href="/auth/signup"
            className="inline-flex items-center justify-center gap-2 px-8 py-3 bg-white text-neutral-900 hover:bg-neutral-100 font-medium text-16 transition-colors duration-300"
          >
            Create free account
            <svg className="w-4 h-4" fill="none" stroke="currentColor" strokeWidth="1.5" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" d="M13.5 4.5L21 12m0 0l-7.5 7.5M21 12H3" />
            </svg>
          </a>
          <a
            href="/galleries"
            className="inline-flex items-center justify-center gap-2 px-8 py-3 border border-white text-white hover:bg-white hover:text-neutral-900 font-medium text-16 transition-colors duration-300"
          >
            Browse galleries
            <svg className="w-4 h-4" fill="none" stroke="currentColor" strokeWidth="1.5" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" d="M13.5 4.5L21 12m0 0l-7.5 7.5M21 12H3" />
            </svg>
          </a>
        </div>

        {/* Trust Badge */}
        <div className="pt-8 border-t border-neutral-700 text-neutral-300 text-14">
          <p>✓ No credit card required • ✓ 100% free to browse • ✓ Trusted by 10,000+ members</p>
        </div>
      </div>
    </div>
  );
}
