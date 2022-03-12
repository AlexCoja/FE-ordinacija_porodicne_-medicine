import React, { useEffect, useRef } from 'react';
import { HERO_SECTION_HEADING } from './HeroSection.constants';
import HeroSectionStyles from './HeroSection.styles';
import { SectionWrapper } from '../../UI/SectionWrapper';
import heroVisual from '../../../assets/images/dexstar-hero.png';
import waveGridImg from '@/public/static/images/dexstar-hero.png';
import { Heading } from '@/components/UI/Heading';
import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/dist/ScrollTrigger';

export const HomeHeroSection = () => {
  gsap.registerPlugin(ScrollTrigger);

  const HeroImageVisualRef = useRef();
  useEffect(() => {
    gsap.to(HeroImageVisualRef.current, {
      scrollTrigger: {
        scrub: 0.5,
        start: 'top 0%',
        end: '100% top',
        endTrigger: HeroImageVisualRef.current
      },
      scaleY: 0.7,
      yPercent: 10
    });
  });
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
          <img ref={HeroImageVisualRef} src={waveGridImg} />
          {/* <Image layout="fill" src={heroVisual} /> */}
        </HeroSectionStyles.Visual>
      </HeroSectionStyles.Wrapper>
    </SectionWrapper>
  );
};
