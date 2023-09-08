import React from 'react';
import { ButtonDashPrimaryStyles } from './ButtonDashPrimary.styles';
import { ButtonDashPrimaryProps } from './ButtonDashPrimary.types';

export const ButtonDashPrimary = ({
  children,
  onClick
}: ButtonDashPrimaryProps) => {
  return (
    <ButtonDashPrimaryStyles.Btn onClick={onClick}>
      {children}
    </ButtonDashPrimaryStyles.Btn>
  );
};
