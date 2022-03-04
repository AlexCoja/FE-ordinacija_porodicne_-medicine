import React from 'react';
import { HERO_SECTION_CONST } from './HeroSection.constants';
import HeroSectionStyles from './HeroSection.styles';
import { HeroSectionProps } from './HeroSection.types';

export const HeroSection = ({ name, isVisible }: HeroSectionProps) => {
  return (
    <HeroSectionStyles.Wrapper>
      <h1>not test</h1>
      {isVisible ? name : HERO_SECTION_CONST}
    </HeroSectionStyles.Wrapper>
  );
};
