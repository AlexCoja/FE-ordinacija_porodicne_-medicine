import React from 'react';
import { Paragraph } from '@/components/UI/Paragraph';
import { FooterBottomStyles } from './FooterBottom.styles';
import { FOOTER_BOTTOM_LINKLIST } from './FooterBottom.constants';
import Link from 'next/link';

export const FooterBottom = () => {
  return (
    <FooterBottomStyles.Wrapper>
      <Paragraph as="p" size="xs">
        © Dexstar 2022 | All right reserved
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
