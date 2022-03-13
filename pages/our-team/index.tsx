import React from 'react';
import { Header } from '@/components/Header';
import { Footer } from '@/components/Footer';
import { PageWrapper } from '@/components/UI/PageWrapper';
import { OurTeam } from '@/components/OurTeam';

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
