import React from 'react';
import { HERO_SECTION_HEADING } from './HeroSection.constants';
import HeroSectionStyles from './HeroSection.styles';
import { SectionWrapper } from '../../UI/SectionWrapper';
import heroVisual from '../../../assets/images/dexstar-hero.png';
// import img from '../../../../public/static/images/placeholders/covers/1.jpg';

export const HomeHeroSection = () => {
  return (
    <SectionWrapper>
      <HeroSectionStyles.Wrapper>
        <HeroSectionStyles.Content>
          <h1>{HERO_SECTION_HEADING}</h1>
        </HeroSectionStyles.Content>
        <HeroSectionStyles.Visual>
          <HeroSectionStyles.VisualImg layout="fill" src={heroVisual} />
          {/* <Image layout="fill" src={heroVisual} /> */}
        </HeroSectionStyles.Visual>
      </HeroSectionStyles.Wrapper>
    </SectionWrapper>
  );
};
