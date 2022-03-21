import React from 'react';
import { Header } from '@/components/Home/Header';
import { Footer } from '@/components/Home/Footer';
import { PageWrapper } from '@/components/UI/PageWrapper';
import { OurTeam } from '@/components/Home/OurTeam';

function OurTeamPage() {
  return (
    <PageWrapper>
      <Header />
      <OurTeam></OurTeam>
      <Footer />
    </PageWrapper>
  );
}

export default OurTeamPage;
