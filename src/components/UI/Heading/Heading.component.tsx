import React from 'react';
import { HeadingStyles } from './Heading.styles';
import { HeadingProps } from './Heading.types';

export const Heading = ({ children, as, size, className }: HeadingProps) => {
  return (
    <HeadingStyles.Heading className={className} size={size} as={as}>
      {children}
    </HeadingStyles.Heading>
  );
};
