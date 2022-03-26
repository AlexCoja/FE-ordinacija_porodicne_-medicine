import React from 'react';

import { KYCButtonStyles } from './KYCButton.styles';

export const KYCButton = (props) => {
  return (
    <KYCButtonStyles.Wrapper href="/dashboards/settings">
      {props.children}
    </KYCButtonStyles.Wrapper>
  );
};
