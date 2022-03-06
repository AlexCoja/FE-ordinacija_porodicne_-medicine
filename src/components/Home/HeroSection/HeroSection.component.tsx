import React from 'react';
import { HERO_SECTION_HEADING } from './HeroSection.constants';
import HeroSectionStyles from './HeroSection.styles';
import { SectionWrapper } from '../../UI/SectionWrapper';
import heroVisual from '../../../assets/images/dexstar-hero.png';
import waveGridImg from '@/public/static/images/dexstar-hero.png';
import { Heading } from '@/components/UI/Heading';

export const HomeHeroSection = () => {
  return (
    <SectionWrapper
      style={{ borderBottom: '1px solid var(--primary9)' }}
      verticalGap="xxl"
    >
      <HeroSectionStyles.Wrapper>
        <HeroSectionStyles.Content>
          <Heading as="h1" size="l">
            {HERO_SECTION_HEADING}
          </Heading>
        </HeroSectionStyles.Content>
        <HeroSectionStyles.Visual>
          {/* <HeroSectionStyles.VisualImg layout="fill" src={heroVisual} /> */}
          <img src={waveGridImg} />
          {/* <Image layout="fill" src={heroVisual} /> */}
        </HeroSectionStyles.Visual>
      </HeroSectionStyles.Wrapper>
    </SectionWrapper>
  );
};
