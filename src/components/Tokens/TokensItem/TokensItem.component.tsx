import React from 'react';
import { Heading } from '@/components/UI/Heading';
import { Paragraph } from '@/components/UI/Paragraph';
import { TokensItemTypes } from './TokensItem.types';

import TokensItemStyles from './TokensItem.styles';

export const TokensItem = ({ title, text }: TokensItemTypes) => {
  return (
    <div>
      <Heading className="tokens__tokens-item" as="h6" size="m">
        {title}
      </Heading>
      <Paragraph as="p" size="m" color="var(--primary5)">
        {text}
      </Paragraph>
    </div>
  );
};
