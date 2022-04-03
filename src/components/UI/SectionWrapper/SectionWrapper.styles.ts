import styled from 'styled-components';
import { SectionWrapperProps } from './SectionWrapper.types';

const verticalGaps = {
  xxl: '240px',
  xl: '144px',
  l: '96px',
  m: '80px',
  s: '64px',
  xs: '56px',
  xxs: '40px'
};
const mobileVerticalGaps = {
  xxl: '160px',
  xl: '106px',
  l: '80px',
  m: '64px',
  s: '52px',
  xs: '40px',
  xxs: '24px'
};

const SectionWrapper = styled.section<SectionWrapperProps>`
  display: flex;
  justify-content: center;
  background-color: var(--primary10);
  color: var(--primary1);
  position: ${(props) => (props.position ? props.position : '')};
  margin-bottom: ${(props) =>
    props.verticalGap ? verticalGaps[props.verticalGap] : ''};
  &.roadmap-section {
    contain: paint;
    padding-top: 160px;
    padding-bottom: 240px;
    @media (orientation: portrait) {
      padding-bottom: 160px;
      padding-top: 0;
    }
  }
  &.vgap-all > * {
    display: grid;
    gap: 56px;
    padding: 144px 0;
  }
  @media (orientation: portrait) {
    margin-bottom: ${(props) =>
      props.verticalGap ? mobileVerticalGaps[props.verticalGap] : ''};
  }
`;
const SectionWrapperInner = styled.div`
  width: 100%;
  max-width: 1248px;
  margin: 0 24px;
  @media (min-width: 750px) {
    margin: 0 48px;
  }
`;
const SectionWrapperStyles = {
  SectionWrapper,
  SectionWrapperInner
};

export default SectionWrapperStyles;
