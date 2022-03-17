import React from 'react';
import { HeadingStyles } from './Heading.styles';
import { HeadingProps } from './Heading.types';

export const Heading = ({
  children,
  as,
  size,
  className,
  style
}: HeadingProps) => {
  return (
    <HeadingStyles.Heading
      className={className}
      size={size}
      as={as}
      style={style}
    >
      {children}
    </HeadingStyles.Heading>
  );
};
