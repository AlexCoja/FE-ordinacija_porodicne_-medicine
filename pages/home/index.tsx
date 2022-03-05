import React from 'react';
// import { HeroSection } from '@/components/HeroSection';
import { HomeHeroSection } from '@/components/Home/HeroSection';
import { ButtonPrimary } from '@/components/UI/ButtonPrimary';

function HeroSectionPage() {
  return (
    <div>
      {/* <HeroSection /> */}
      <HomeHeroSection />
      <ButtonPrimary href="igor">dsadasda</ButtonPrimary>
    </div>
  );
}

export default HeroSectionPage;
