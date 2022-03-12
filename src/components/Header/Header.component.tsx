import React, { useState } from 'react';
import { SectionWrapper } from '../UI/SectionWrapper';
import { HeaderStyles } from './Header.styles';
import logoPrimary from '@/public/static/images/logo/logo-primary.svg';
import menuSvg from '@/public/static/images/menu-svg.svg';
import { HeaderNav } from './HeaderNav/HeaderNav.component';
import { HeaderAcc } from './HeaderAcc';
import { HeaderMobileTrigger } from './HeaderMobileTrigger';
import { HeaderProps } from './Header.types';
import styled from 'styled-components';

export const Header = ({ test }: HeaderProps) => {
  const [showMenu, setShowMenu] = useState(false);

  const showMenuHandler = function () {
    if (!showMenu) {
      setShowMenu(true);
    } else {
      setShowMenu(false);
    }
  };

  if (!showMenu) {
    test = true;
  } else {
    test = false;
  }
  const Nav = styled.nav`
    position: fixed;
    width: 100%;
    height: 100%;
    background: rgba(0,0,0, 0.32);
    backdrop-filter: blur(24px);
    z-index: 9999;
    top: 0;
    opacity: 1;
    opacity: ${showMenu ? '1' : '0'};
    left: ${showMenu ? '0%' : '100%'};
    padding: 24px;
    transition: all ease-out 0.35s;
    padding-top: calc(72px + 48px);
    display: flex;
    flex-direction: column;
    @media (min-width: 1100px) {
      opacity: 1;
      position: relative;
      top: unset;
      left: unset;
      background: transparent;
      display: flex;
      flex-direction: row;
      align-items: center;
      justify-content: space-between;
      padding 0;
    }
  `;

  return (
    // <SectionWrapper style={{ borderBottom: '1px solid var(--primary9);' }}>
    <SectionWrapper>
      <HeaderStyles.Wrapper>
        <HeaderStyles.Logo>
          <img src={logoPrimary} alt="" />
        </HeaderStyles.Logo>
        <Nav isThere={test}>
          <HeaderNav></HeaderNav>
          <HeaderAcc></HeaderAcc>
          <HeaderStyles.menuSvgWrap>
            <img src={menuSvg}></img>
          </HeaderStyles.menuSvgWrap>
        </Nav>
        <HeaderMobileTrigger
          showMenuFunction={showMenuHandler}
        ></HeaderMobileTrigger>
      </HeaderStyles.Wrapper>
    </SectionWrapper>
  );
};
