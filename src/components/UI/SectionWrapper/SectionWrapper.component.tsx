import React from 'react';
import SectionWrapperStyles from './SectionWrapper.styles';
import { SectionWrapperProps } from './SectionWrapper.types';

export const SectionWrapper = ({
  children,
  // verticalGap
}: SectionWrapperProps) => {
  return (
    <SectionWrapperStyles.SectionWrapper>
      <SectionWrapperStyles.SectionWrapperInner>
        {children}
      </SectionWrapperStyles.SectionWrapperInner>
    </SectionWrapperStyles.SectionWrapper>
  );
};
