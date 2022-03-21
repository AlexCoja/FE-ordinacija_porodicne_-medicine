import React from 'react';
import { HomeHeroSection } from '@/components/Home/HeroSection';
import { Highlights } from '@/components/Home/Highlights';
import { Vission } from '@/components/Home/Vission';
import { Tokens } from '@/components/Home/Tokens';
import { Header } from '@/components/Home/Header';
import { Footer } from '@/components/Home/Footer';
import { Roadmap } from '@/components/Home/Roadmap';
import { PageWrapper } from '@/components/UI/PageWrapper';
import { TeamMembers } from '@/components/Home/TeamMembers';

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
