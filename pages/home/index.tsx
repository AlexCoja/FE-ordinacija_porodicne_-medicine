import React from 'react';
// import { HeroSection } from '@/components/HeroSection';
import { HomeHeroSection } from '@/components/Home/HeroSection';
import { Highlights } from '@/components/Highlights';
import { Vission } from '@/components/Vission';

function HeroSectionPage() {
  return (
    <div>
      {/* <HeroSection /> */}
      {/* <HomeHeroSection /> */}
      <Vission />
      <Highlights />
      <HomeHeroSection />
    </div>
  );
}

export default HeroSectionPage;
