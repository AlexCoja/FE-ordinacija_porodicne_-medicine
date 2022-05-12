import styled from 'styled-components';

const Wrapper = styled.div`
  display: grid;
  grid-template: 72px / auto 1fr;
  position: sticky;
  top: 0;
`;

const Logo = styled.a`
  display: flex;
  justify-content: center;
  width: 200px;
  position: relative;
  z-index: 10000;
  img {
    width: 100%;
  }
`;

const Nav = styled.nav`
  overflow: hidden;
  position: fixed;
  width: 100%;
  height: 100%;
  background: rgba(0, 0, 0, 0.32);
  backdrop-filter: blur(24px);
  z-index: 9999;
  top: 0;
  opacity: 1;
  opacity: ${(props) => (props.isOpen ? '1' : '0')};
  left: ${(props) => (props.isOpen ? '0%' : '100%')};
  padding: 24px;
  transition: all ease-out 0.35s;
  padding-top: calc(72px + 48px);
  display: flex;
  flex-direction: column;
  @media (min-width: 1100px) {
    backdrop-filter: blur(0px);
    opacity: 1;
    position: relative;
    top: unset;
    left: unset;
    background: transparent;
    display: flex;
    flex-direction: row;
    align-items: center;
    justify-content: space-between;
    padding: 0;
  }
`;

const menuSvgWrap = styled.div`
  position: absolute;
  right: 0;
  bottom: 0;
  z-index: 10000;
  height: 160px;
  img {
    height: 100%;
  }
  @media (min-width: 1100px) {
    display: none;
  }
`;

export const HeaderStyles = {
  Wrapper,
  Logo,
  menuSvgWrap,
  Nav
};
