import React from 'react';
import { Paragraph } from '@/components/UI/Paragraph';
import { FooterBottomStyles } from './FooterBottom.styles';
import {
  FOOTER_BOTTOM_LINKLIST,
  FOOTER_CREDITS
} from './FooterBottom.constants';
import Link from 'next/link';

export const FooterBottom = () => {
  return (
    <FooterBottomStyles.Wrapper>
      <Paragraph as="p" size="xs">
        {FOOTER_CREDITS}
      </Paragraph>
      <FooterBottomStyles.LinkList>
        {FOOTER_BOTTOM_LINKLIST.map((link) => (
          <Link key={link.name} href={link.path}>
            <a> {link.name}</a>
          </Link>
        ))}
      </FooterBottomStyles.LinkList>
    </FooterBottomStyles.Wrapper>
  );
};
