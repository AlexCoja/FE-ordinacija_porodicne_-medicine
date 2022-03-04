import React from 'react';

import { HighlightItemStyles } from './HighlightItem.styels';

export const HighlightItem = (props) => {
  return (
    <>
      <HighlightItemStyles.Wrapper>
        <HighlightItemStyles.Icon></HighlightItemStyles.Icon>
        <HighlightItemStyles.Heading>{props.title}</HighlightItemStyles.Heading>
      </HighlightItemStyles.Wrapper>
    </>
  );
};
