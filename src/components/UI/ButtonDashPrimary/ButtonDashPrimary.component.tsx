import React from 'react';
import { ButtonDashPrimaryStyles } from './ButtonDashPrimary.styles';
import { ButtonDashPrimaryProps } from './ButtonDashPrimary.types';

export const ButtonDashPrimary = ({ children }: ButtonDashPrimaryProps) => {
  return <ButtonDashPrimaryStyles.Btn>{children}</ButtonDashPrimaryStyles.Btn>;
};
