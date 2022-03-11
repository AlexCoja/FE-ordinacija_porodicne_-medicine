import styled from 'styled-components';
import { HeaderProps } from './Header.types';

const Wrapper = styled.div`
  display: grid;
  grid-template: 72px / auto 1fr;
`;

const Logo = styled.div`
  display: flex;
  justify-content: center;
  width: 200px;
  position: relative;
  z-index: 10000;
  img {
    width: 100%;
  }
`;

export const HeaderStyles = {
  Wrapper,
  Logo
  // Nav
};
