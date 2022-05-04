import React from 'react';
import { Heading } from '@/components/UI/Heading';
import { FooterSocialStyles } from './FooterSocial.styles';
import {
  FOOTER_SOCIAL_LINKLIST,
  FOOTER_SOCIAL_TITLE
} from './FooterSocial.constants';

export const FooterSocial = () => {
  return (
    <FooterSocialStyles.Wrapper>
      <Heading size="l" as="h4">
        {FOOTER_SOCIAL_TITLE}
      </Heading>
      <FooterSocialStyles.LinkList>
        {FOOTER_SOCIAL_LINKLIST.map((link) => (
          <FooterSocialStyles.LinkWrap
            key={link.name}
            href={link.path}
            target="_blank"
          >
            <img src={link.icon}></img>
            <span>{link.name}</span>
          </FooterSocialStyles.LinkWrap>
        ))}
      </FooterSocialStyles.LinkList>
    </FooterSocialStyles.Wrapper>
  );
};
