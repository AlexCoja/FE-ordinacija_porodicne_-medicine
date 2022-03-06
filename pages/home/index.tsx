import React from 'react';
// import { HeroSection } from '@/components/HeroSection';
import { HomeHeroSection } from '@/components/Home/HeroSection';
import { Highlights } from '@/components/Highlights';
import { Vission } from '@/components/Vission';
import { Tokens } from '@/components/Tokens';

function HeroSectionPage() {
  return (
    <div style={{ backgroundColor: 'var(--primary10)' }}>
      {/* <HeroSection /> */}
      {/* <HomeHeroSection /> */}
      <HomeHeroSection />
      <Highlights />
      <Vission />
      <Tokens />
      {/* <h1>dasdsa</h1> */}
    </div>
  );
}

export default HeroSectionPage;
