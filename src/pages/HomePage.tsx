import { useState } from 'react';
import { HeroSection } from '../components/sections/HeroSection';
import { BrandsSection } from '../components/sections/BrandsSection';
import { CatalogSection } from '../components/sections/CatalogSection';
import { ServicesSection } from '../components/sections/ServicesSection';
import { TestimonialsSection } from '../components/sections/TestimonialsSection';
import { ContactSection } from '../components/sections/ContactSection';

export const HomePage: React.FC = () => {
  const [selectedBrand, setSelectedBrand] = useState<string | null>(null);

  const handleBrandSelect = (brand: string | null) => {
    setSelectedBrand(brand);
    // Auto-scroll to catalogue when brand is selected
    if (brand) {
      setTimeout(() => {
        document.getElementById('catalogue')?.scrollIntoView({ behavior: 'smooth' });
      }, 300);
    }
  };

  return (
    <>
      <HeroSection />
      <BrandsSection selectedBrand={selectedBrand} onSelectBrand={handleBrandSelect} />
      <CatalogSection filterBrand={selectedBrand} />
      <ServicesSection />
      <TestimonialsSection />
      <ContactSection />
    </>
  );
};
