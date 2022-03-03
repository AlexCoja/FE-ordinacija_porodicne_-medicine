import React from 'react';
import { HERO_SECTION_CONST } from './HeroSection.constants';
import HeroSectionStyles from './HeroSection.styles';
import { HeroSectionProps } from './HeroSection.types';

export const HeroSection = ({ name, isVisible }: HeroSectionProps) => {
  return (
    <HeroSectionStyles.Wrapper>
      {isVisible ? name : HERO_SECTION_CONST}
    </HeroSectionStyles.Wrapper>
  );
};
