import React from 'react';
import { HomeHeroSection } from '@/components/Home/HeroSection';
import { Highlights } from '@/components/Highlights';
import { Vission } from '@/components/Vission';
import { Tokens } from '@/components/Tokens';
import { Header } from '@/components/Header';
import { Footer } from '@/components/Footer';
import { Roadmap } from '@/components/Roadmap';

function HeroSectionPage() {
  return (
    <div style={{ backgroundColor: 'var(--primary10)' }}>
      <Header></Header>
      <HomeHeroSection />
      <Highlights />
      <Vission />
      <Tokens />
      <Roadmap></Roadmap>
      <Footer></Footer>
    </div>
  );
}

export default HeroSectionPage;
