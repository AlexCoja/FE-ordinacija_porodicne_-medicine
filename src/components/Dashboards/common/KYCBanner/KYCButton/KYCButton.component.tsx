import React from 'react';

import { KYCButtonStyles } from './KYCButton.styles';
import { KYCBTNTypes } from './KYCButton.types';

export const KYCButton = ({ children, href }: KYCBTNTypes) => {
  return (
    <KYCButtonStyles.Wrapper href={href}>{children}</KYCButtonStyles.Wrapper>
  );
};
