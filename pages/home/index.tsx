import React from 'react';
import { HeroSection } from '@/components/HeroSection';
import { HomeHeroSection } from '@/components/Home/HeroSection';
import { Highlights } from '@/components/Highlights';

function HeroSectionPage() {
  return (
    <div>
      {/* <HeroSection /> */}
      <HomeHeroSection />
      <Highlights />
    </div>
  );
}

export default HeroSectionPage;
