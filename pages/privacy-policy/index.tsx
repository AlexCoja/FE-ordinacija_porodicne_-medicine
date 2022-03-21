import React from 'react';
import { Header } from '@/components/Home/Header';
import { Footer } from '@/components/Home/Footer';
import { PageWrapper } from '@/components/UI/PageWrapper';
import { Paragraph } from '@/components/UI/Paragraph';
import { Heading } from '@/components/UI/Heading';
import { SectionWrapper } from '@/components/UI/SectionWrapper';

function PrivacyPolicy() {
  return (
    <PageWrapper>
      <Header></Header>

      <SectionWrapper classNames="vgap-all">
        <Heading as="h1" size="xl">
          Terms of use
        </Heading>
        <Paragraph as="p" size="m">
          This page tells you the terms on which you may use this website
          (www.DexStar.io) and mobile applications (the “Site”). By using this
          Site, you indicate that you accept these terms of use and that you
          agree to abide by them. If you do not agree to these terms of use,
          please refrain from using this Site.
        </Paragraph>
        <Heading as="h1" size="s">
          Information About Us
        </Heading>
        <Paragraph as="p" size="m">
          www.DexStar.to is a Site operated by Dexstar Services Pte Ltd (“We”).
          We are registered in Singapore under company and have our registered
          office at 36 Robinson Road, WeWork Cityhouse #02-01, Singapore 068877.
        </Paragraph>
      </SectionWrapper>
      <Footer></Footer>
    </PageWrapper>
  );
}

export default PrivacyPolicy;
