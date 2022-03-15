import React, { useEffect, useState } from 'react';
import { SectionWrapper } from '../UI/SectionWrapper';
import { HeaderStyles } from './Header.styles';
import logoPrimary from '@/public/static/images/logo/logo-primary.svg';
import menuSvg from '@/public/static/images/menu-svg.svg';
import { HeaderNav } from './HeaderNav/HeaderNav.component';
import { HeaderAcc } from './HeaderAcc';
import { HeaderMobileTrigger } from './HeaderMobileTrigger';
import { HeaderProps } from './Header.types';

export const Header = ({ isThere }: HeaderProps) => {
  const [showMenu, setShowMenu] = useState(false);
  const nextApp = document.querySelector('#__next');
  let wp =
    'https://dexstar.io/wp-content/uploads/2021/09/Dexstar-Whitepaper-FINAL-2.pdf';
  useEffect(() => {});

  const showMenuHandler = function () {
    if (!showMenu) {
      setShowMenu(true);
      nextApp.style.overflow = 'hidden';
    } else {
      setShowMenu(false);
      nextApp.style.overflow = 'auto';
    }
  };

  return (
    // <SectionWrapper style={{ borderBottom: '1px solid var(--primary9);' }}>
    <SectionWrapper style={{ borderBottom: '1px solid var(--primary9)' }}>
      <HeaderStyles.Wrapper>
        <HeaderStyles.Logo href="/">
          <img src={logoPrimary} alt="" />
        </HeaderStyles.Logo>
        <HeaderStyles.Nav isThere={showMenu}>
          <HeaderNav></HeaderNav>
          <HeaderAcc></HeaderAcc>
          <HeaderStyles.menuSvgWrap>
            <img src={menuSvg}></img>
          </HeaderStyles.menuSvgWrap>
        </HeaderStyles.Nav>
        <HeaderMobileTrigger
          showMenuFunction={showMenuHandler}
        ></HeaderMobileTrigger>
      </HeaderStyles.Wrapper>
    </SectionWrapper>
  );
};
