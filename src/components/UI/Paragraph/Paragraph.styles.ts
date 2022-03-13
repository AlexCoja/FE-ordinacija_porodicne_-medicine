import styled from 'styled-components';
import { ParagraphProps } from './Paragraph.types';

const fontSizes = {
  xl: '24px',
  l: '22px',
  m: '20px',
  s: '18px',
  xs: '16px'
};

const mobileFontSize = {
  xl: '20px',
  l: '18px',
  m: '16px',
  s: '15px',
  xs: '14px'
};

const Paragraph = styled.p<ParagraphProps>`
  color: white;
  color: ${(props) => (props.color ? props.color : 'var(--primary1)')};
  font-size: ${(props) => fontSizes[props.size]};
  font-weight: 500;
  @media (orientation: portrait) {
    font-size: ${(props) => mobileFontSize[props.size]};
  }
`;

export const ParagraphStyles = {
  Paragraph
};
