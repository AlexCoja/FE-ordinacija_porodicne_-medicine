import React from 'react';
import { PageWrapperStyle } from './PageWrapper.styles';
import { PageWrapperTypes } from './PageWrapper.types';

export const PageWrapper = ({ children, ref }: PageWrapperTypes) => {
  return <PageWrapperStyle ref={ref}> {children}</PageWrapperStyle>;
};
