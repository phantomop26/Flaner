'use client';

const testimonials = [
  {
    name: 'Alex Chen',
    role: 'Art Collector',
    text: 'Flaner made it incredibly easy to discover galleries I never knew existed. The personalized recommendations are spot-on.',
    initials: 'AC',
  },
  {
    name: 'Maria Rodriguez',
    role: 'Gallery Owner',
    text: 'Our gallery visibility increased significantly after joining Flaner. The platform connects us with serious collectors.',
    initials: 'MR',
  },
  {
    name: 'James Mitchell',
    role: 'Investment Professional',
    text: 'The market intelligence features have become essential to my art investment research. Highly recommend.',
    initials: 'JM',
  },
];

export default function TestimonialsSection() {
  return (
    <div className="bg-white py-20 px-6 border-b border-neutral-200">
      <div className="max-w-7xl mx-auto">
        {/* Header */}
        <div className="text-center space-y-4 mb-16">
          <div className="inline-flex items-center gap-2 px-3 py-1 bg-neutral-100 border border-neutral-200 rounded">
            <span className="w-2 h-2 bg-neutral-900 rounded-full"></span>
            <span className="text-12 font-medium text-neutral-600">Testimonials</span>
          </div>
          <h2 className="text-28 font-medium text-neutral-900">
            Loved by collectors and galleries
          </h2>
        </div>

        {/* Testimonials Grid */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {testimonials.map((testimonial, index) => (
            <div key={index} className="border border-neutral-200 hover:border-neutral-900 p-6 transition-all duration-300 group">
              {/* Stars */}
              <div className="flex gap-1 mb-4">
                {[...Array(5)].map((_, i) => (
                  <svg key={i} className="w-4 h-4 text-neutral-900" fill="currentColor" viewBox="0 0 20 20">
                    <path d="M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.07 3.292a1 1 0 00.95.69h3.462c.969 0 1.371 1.24.588 1.81l-2.8 2.034a1 1 0 00-.364 1.118l1.07 3.292c.3.921-.755 1.688-1.54 1.118l-2.8-2.034a1 1 0 00-1.175 0l-2.8 2.034c-.784.57-1.838-.197-1.539-1.118l1.07-3.292a1 1 0 00-.364-1.118L2.98 8.72c-.783-.57-.38-1.81.588-1.81h3.461a1 1 0 00.951-.69l1.07-3.292z" />
                  </svg>
                ))}
              </div>

              {/* Quote */}
              <p className="text-16 text-neutral-700 mb-6 group-hover:text-neutral-900 transition-colors">
                "{testimonial.text}"
              </p>

              {/* Author */}
              <div className="flex items-center gap-3">
                <div className="w-10 h-10 bg-neutral-900 rounded-full flex items-center justify-center">
                  <span className="text-12 font-medium text-white">{testimonial.initials}</span>
                </div>
                <div>
                  <p className="text-14 font-medium text-neutral-900">{testimonial.name}</p>
                  <p className="text-12 text-neutral-500">{testimonial.role}</p>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
