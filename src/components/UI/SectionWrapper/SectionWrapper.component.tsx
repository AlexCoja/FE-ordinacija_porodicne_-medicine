import { ClassNames } from '@emotion/react';
import React from 'react';
import SectionWrapperStyles from './SectionWrapper.styles';
import { SectionWrapperProps } from './SectionWrapper.types';

export const SectionWrapper = ({
  children,
  position,
  verticalGap,
  style,
  classNames
}: SectionWrapperProps) => {
  return (
    <SectionWrapperStyles.SectionWrapper
      position={position}
      verticalGap={verticalGap}
      style={style}
      className={classNames}
    >
      <SectionWrapperStyles.SectionWrapperInner>
        {children}
      </SectionWrapperStyles.SectionWrapperInner>
    </SectionWrapperStyles.SectionWrapper>
  );
};
