import React from 'react';
import { FooterExtrasStyles } from './FooterExtras.styles';
import { Heading } from '@/components/UI/Heading';
import { FOOTER_EXTRAS_LINKLIST } from './FooterExtras.constants';
import Link from 'next/link';

export const FooterExtras = () => {
  return (
    <FooterExtrasStyles.Wrapper>
      <Heading size="l" as="h4">
        Useful links
      </Heading>
      <FooterExtrasStyles.LinkList>
        {FOOTER_EXTRAS_LINKLIST.map((link) => (
          <Link key={link.name} href={link.path}>
            <a> {link.name}</a>
          </Link>
        ))}
      </FooterExtrasStyles.LinkList>
    </FooterExtrasStyles.Wrapper>
  );
};
