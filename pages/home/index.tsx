import React from 'react';
import { HomeHeroSection } from '@/components/Home/HeroSection';
import { Highlights } from '@/components/Highlights';
import { Vission } from '@/components/Vission';
import { Tokens } from '@/components/Tokens';
import { Header } from '@/components/Header';
import { Footer } from '@/components/Footer';
import { Roadmap } from '@/components/Roadmap';
import { PageWrapper } from '@/components/UI/PageWrapper';
import { TeamMembers } from '@/components/TeamMembers';

function Home() {
  return (
    <PageWrapper>
      <Header></Header>
      <HomeHeroSection />
      <Highlights />
      <Vission />
      <TeamMembers />
      <Tokens />
      <Roadmap></Roadmap>
      <Footer></Footer>
    </PageWrapper>
  );
}

export default Home;
