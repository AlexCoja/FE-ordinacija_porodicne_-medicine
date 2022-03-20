import styled from 'styled-components';
import { HeadingProps } from './Heading.types';

const fontSizes = {
  xl: '60px',
  l: '50px',
  m: '44px',
  s: '38px'
};

const mobileFontSize = {
  xl: '40px',
  l: '35px',
  m: '30px',
  s: '24px'
};

const Heading = styled.p<HeadingProps>`
  color: var(--primary1);
  font-size: 30px;
  font-size: ${(props) => fontSizes[props.size]};
  font-weight: 700;
  line-height: 120%;
  @media (orientation: portrait) {
    font-size: ${(props) => mobileFontSize[props.size]};
  }
`;

export const HeadingStyles = {
  Heading
};
