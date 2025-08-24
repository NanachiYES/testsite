import React from "react";
import HeroSection from "@/components/HeroSection";
import BenefitsSection from "@/components/BenefitsSection";
import ProductsSection from "@/components/ProductsSection";
import ServicesSection from "@/components/ServicesSection";
import TestimonialsSection from "@/components/TestimonialsSection";
import ContactSection from "@/components/ContactSection";
import GallerySection from "@/components/GallerySection";
import ColorSamplesSection from "@/components/ColorSamplesSection";

const Home: React.FC = () => {
  return (
    <>
      <HeroSection />
      <BenefitsSection />
      <ProductsSection />
      <ServicesSection />
      <TestimonialsSection />
      <ContactSection />
      <GallerySection />
      <ColorSamplesSection />
    </>
  );
};

export default Home;
