import { ReactNode } from 'react';

export type ParagraphProps = {
  as: string;
  children: ReactNode;
  size?: string;
  color?: string;
  className?: string;
};
