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
      <HomeHeroSection />
      <Highlights />
      <Vission />
      {/* <h1>dasdsa</h1> */}
    </div>
  );
}

export default HeroSectionPage;
