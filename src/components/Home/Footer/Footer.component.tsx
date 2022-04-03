import React from 'react';
import { SectionWrapper } from '../../UI/SectionWrapper';
import logoPrimary from '@/public/static/images/logo/logo-primary.svg';
import { FooterSocial } from './FooterSocial';
import { FooterStyles } from './Footer.styles';
import { FooterExtras } from './FooterExtras';
import { FooterBottom } from './FooterBottom';
export const Footer = () => {
  return (
    <SectionWrapper>
      <FooterStyles.Logo>
        <img src={logoPrimary} alt="" />
      </FooterStyles.Logo>
      <FooterStyles.Main>
        <FooterSocial />
        <FooterExtras />
      </FooterStyles.Main>
      <FooterBottom></FooterBottom>
    </SectionWrapper>
  );
};
