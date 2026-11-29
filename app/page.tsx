'use client';

import Navbar from '@/components/Navbar';
import Hero from '@/components/Hero';
import FeatureCarousel from '@/components/FeatureCarousel';
import FeaturedGalleries from '@/components/FeaturedGalleries';
import StatsSection from '@/components/StatsSection';
import TestimonialsSection from '@/components/TestimonialsSection';
import CTASection from '@/components/CTASection';
import Footer from '@/components/Footer';

export default function Home() {
  return (
    <>
      <Navbar />
      
      {/* Hero Section */}
      <Hero />

      {/* Features Carousel Section */}
      <FeatureCarousel />

      {/* Featured Galleries */}
      <FeaturedGalleries />

      {/* Stats Section */}
      <StatsSection />

      {/* Testimonials Section */}
      <TestimonialsSection />

      {/* CTA Section */}
      <CTASection />

      <Footer />
    </>
  );
}
