import React from 'react';
import { HeadingStyles } from './Heading.styles';
import { HeadingProps } from './Heading.types';

export const Heading = ({ children, as, size }: HeadingProps) => {
  return (
    <HeadingStyles.Heading size={size} as={as}>
      {children}
    </HeadingStyles.Heading>
  );
};
