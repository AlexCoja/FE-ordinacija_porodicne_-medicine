import React from 'react';
import { ButtonPrimary } from '../UI/ButtonPrimary';
import { SectionWrapper } from '../UI/SectionWrapper';
import { BUTTON_TEXT } from './Vission.constants';

export const Vission = () => {
  return (
    <SectionWrapper>
      <ButtonPrimary href="igor">{BUTTON_TEXT}</ButtonPrimary>
    </SectionWrapper>
  );
};
