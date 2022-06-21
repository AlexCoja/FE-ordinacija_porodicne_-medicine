import React, { useEffect, useRef } from 'react';
import {
  HERO_SECTION_HEADING,
  HERO_SECTION_SUBHEADING
} from './HeroSection.constants';
import HeroSectionStyles from './HeroSection.styles';
import { SectionWrapper } from '../../UI/SectionWrapper';
// import waveGridImg from '@/public/static/images/dexstar-hero.png';
import waveGridImgGreen from '@/public/static/images/dexstar-hero-green.png';
import { Heading } from '@/components/UI/Heading';
import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/dist/ScrollTrigger';
import { Paragraph } from '@/components/UI/Paragraph';

// import HeroAPRCard from './HeroAPRCard/HeroAPRCard.component';

export const HomeHeroSection = () => {
  gsap.registerPlugin(ScrollTrigger);

  const HeroImageVisualRef = useRef();
  useEffect(() => {
    window.addEventListener('mousemove', (e) => {
      const x = `-${e.pageX * 0.2}`;

      const yy = Math.min(e.pageY, 1000);
      const yCap = yy * 0.0002;
      const yMoveCap = Math.min(e.pageY * 0.2, 100);

      gsap.to(HeroImageVisualRef.current, {
        x: x,
        scaleY: 1 - yCap,
        y: yMoveCap
      });
    });
  });

  useEffect(() => {
    gsap.to(HeroImageVisualRef.current, {
      scrollTrigger: {
        scrub: 0.5,
        start: 'top 0%',
        end: '100% top',
        endTrigger: HeroImageVisualRef.current
      },
      yPercent: 10
    });
  });
  return (
    <SectionWrapper
      style={{ borderBottom: '1px solid var(--primary9)' }}
      verticalGap="xxl"
    >
      <div className=""></div>
      <HeroSectionStyles.Wrapper>
        <HeroSectionStyles.Content>
          <Heading as="h1" size="l">
            {HERO_SECTION_HEADING}
          </Heading>
          <Paragraph as="p" size="l">
            {HERO_SECTION_SUBHEADING}
          </Paragraph>
          {/* TODO: Removed per management request */}
          {/* <HeroAPRCard /> */}
        </HeroSectionStyles.Content>
        <HeroSectionStyles.Visual>
          {/* <HeroSectionStyles.VisualImg layout="fill" src={heroVisual} /> */}
          <img ref={HeroImageVisualRef} src={waveGridImgGreen} />
        </HeroSectionStyles.Visual>
      </HeroSectionStyles.Wrapper>
    </SectionWrapper>
  );
};
