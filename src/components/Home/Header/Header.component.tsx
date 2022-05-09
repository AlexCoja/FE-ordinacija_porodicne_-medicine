import React, { useState } from 'react';
import { SectionWrapper } from '../../UI/SectionWrapper';
import { HeaderStyles } from './Header.styles';
import logoPrimary from '@/public/static/images/logo/logo-primary.svg';
// import menuSvg from '@/public/static/images/menu-svg.svg';
import menuSvgGreen from '@/public/static/images/menu-svg-green.svg';
import { HeaderNav } from './HeaderNav/HeaderNav.component';
import { HeaderAcc } from './HeaderAcc';
import { HeaderMobileTrigger } from './HeaderMobileTrigger';

export const Header = () => {
  const [showMenu, setShowMenu] = useState(false);
  const nextApp = document.querySelector<HTMLElement>('#__next');

  // Show and hide menu nav on click
  const showMenuHandler = function () {
    if (!showMenu) {
      setShowMenu(true);
      nextApp.style.overflow = 'hidden';
    } else {
      setShowMenu(false);
      nextApp.style.overflow = 'initial';
    }
  };

  // Hide menu after rendering new page
  if (!showMenu) {
    nextApp.style.overflow = 'initial';
  } else {
    nextApp.style.overflow = 'hidden';
  }

  return (
    <SectionWrapper
      style={{
        borderBottom: '1px solid var(--primary9)',
        position: 'sticky',
        top: 0,
        zIndex: 99999
      }}
    >
      <HeaderStyles.Wrapper>
        <HeaderStyles.Logo href="/">
          <img src={logoPrimary} />
        </HeaderStyles.Logo>
        <HeaderStyles.Nav showMenuFunction={showMenuHandler} isOpen={showMenu}>
          <HeaderNav></HeaderNav>
          <HeaderAcc></HeaderAcc>
          <HeaderStyles.menuSvgWrap>
            <img src={menuSvgGreen}></img>
          </HeaderStyles.menuSvgWrap>
        </HeaderStyles.Nav>
        <HeaderMobileTrigger
          showMenuFunction={showMenuHandler}
        ></HeaderMobileTrigger>
      </HeaderStyles.Wrapper>
    </SectionWrapper>
  );
};
