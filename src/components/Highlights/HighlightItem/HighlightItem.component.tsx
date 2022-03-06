import React from 'react';

import { HighlightItemStyles } from './HighlightItem.styels';
import { HighlightTypes } from './HighlightItem.types';

export const HighlightItem = ({ iconURL, title }: HighlightTypes) => {
  return (
    <>
      <HighlightItemStyles.Wrapper>
        <HighlightItemStyles.Icon className="highlights__item">
          <img src={iconURL} />
        </HighlightItemStyles.Icon>
        <HighlightItemStyles.Heading>{title}</HighlightItemStyles.Heading>
      </HighlightItemStyles.Wrapper>
    </>
  );
};
