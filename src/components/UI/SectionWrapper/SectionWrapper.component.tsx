import React from 'react';
// import { HERO_SECTION_CONST } from './SectionWrapper.constants';
import SectionWrapperStyles from './SectionWrapper.styles';
import { SectionWrapperProps } from './SectionWrapper.types';

export const SectionWrapper = ({ verticalGap }: SectionWrapperProps) => {
  return (
    <SectionWrapperStyles.SectionWrapper>
      <SectionWrapperStyles.SectionWrapperInner></SectionWrapperStyles.SectionWrapperInner>
      {/* {isVisible ? name : HERO_SECTION_CONST} */}
    </SectionWrapperStyles.SectionWrapper>
  );
};
