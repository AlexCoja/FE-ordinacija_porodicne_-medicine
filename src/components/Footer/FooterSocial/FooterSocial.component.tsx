import React from 'react';
import Link from 'next/link';
import { Heading } from '@/components/UI/Heading';
import { FooterSocialStyles } from './FooterSocial.styles';
import { FOOTER_SOCIAL_LINKLIST } from './FooterSocial.constants';

export const FooterSocial = () => {
  return (
    <FooterSocialStyles.Wrapper>
      <Heading size="l" as="h4">
        Join the community
      </Heading>
      <FooterSocialStyles.LinkList>
        {FOOTER_SOCIAL_LINKLIST.map((link) => (
          <Link key={link.name} href={link.path}>
            <a target="_blank"> {link.name}</a>
          </Link>
        ))}
      </FooterSocialStyles.LinkList>
    </FooterSocialStyles.Wrapper>
  );
};
