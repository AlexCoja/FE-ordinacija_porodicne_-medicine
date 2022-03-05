import React from 'react';
// import { HeroSection } from '@/components/HeroSection';
import { HomeHeroSection } from '@/components/Home/HeroSection';
import { ButtonPrimary } from '@/components/UI/ButtonPrimary';
import { Heading } from '@/components/UI/Heading';
import { Paragraph } from '@/components/UI/Paragraph';

function HeroSectionPage() {
  return (
    <div>
      {/* <HeroSection /> */}
      <HomeHeroSection />
      <ButtonPrimary href="igor">dsadasda</ButtonPrimary>
      <Heading size="l" as="h4">
        rarrrr
      </Heading>
      <Paragraph as="p">IGOR</Paragraph>
    </div>
  );
}

export default HeroSectionPage;
