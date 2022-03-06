import React from 'react';
import SectionWrapperStyles from './SectionWrapper.styles';
import { SectionWrapperProps } from './SectionWrapper.types';

export const SectionWrapper = ({
  children,
  position
}: // verticalGap
SectionWrapperProps) => {
  return (
    <SectionWrapperStyles.SectionWrapper position={position}>
      <SectionWrapperStyles.SectionWrapperInner position={position}>
        {children}
      </SectionWrapperStyles.SectionWrapperInner>
    </SectionWrapperStyles.SectionWrapper>
  );
};
