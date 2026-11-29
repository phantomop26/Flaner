'use client';

import Navbar from '@/components/Navbar';
import GalleryImageCarousel from '@/components/GalleryImageCarousel';
import Hero from '@/components/Hero';
import FeatureCarousel from '@/components/FeatureCarousel';
import FeaturedGalleries from '@/components/FeaturedGalleries';
import HowItWorks from '@/components/HowItWorks';
import StatsSection from '@/components/StatsSection';
import TestimonialsSection from '@/components/TestimonialsSection';
import CTASection from '@/components/CTASection';
import Footer from '@/components/Footer';

export default function Home() {
  return (
    <>
      <Navbar />
      
      {/* Gallery Image Carousel - ON TOP */}
      <GalleryImageCarousel />

      {/* Hero Section - BELOW CAROUSEL */}
      <Hero />

      {/* Features Carousel Section */}
      <FeatureCarousel />

      {/* Featured Galleries */}
      <FeaturedGalleries />

      {/* How It Works */}
      <HowItWorks />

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
