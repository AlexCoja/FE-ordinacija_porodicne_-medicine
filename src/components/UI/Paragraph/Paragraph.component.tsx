import React from 'react';
import { ParagraphStyles } from './Paragraph.styles';
import { ParagraphProps } from './Paragraph.types';

export const Paragraph = ({ children, as, size, color }: ParagraphProps) => {
  return (
    <ParagraphStyles.Paragraph color={color} size={size} as={as}>
      {children}
    </ParagraphStyles.Paragraph>
  );
};
