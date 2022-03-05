import styled from 'styled-components';
import Image from 'next/image';

const Wrapper = styled.div`
  width: 100%;
  height: 100vh;
  display: grid;
  grid-template: auto / 1fr 1fr;
  @media (orientation: portrait) {
    display: flex;
    flex-direction: column;
    height: auto;
  }
`;

const VisualImg = styled(Image)`
  // height: 35vh !important;
  width: auto;
`;

const Content = styled.div`
  display: flex;
  align-items: flex-end;
  padding-bottom: 96px;
  padding-right: 48px;
  font-size: 56px;
  letter-spacing: -0.03em;
  line-height: 120%;
  @media (orientation: portrait) {
    font-size: 40px;
    padding: 0;
    padding-top: 144px;
    padding-bottom: 48px;
  }
`;
const Visual = styled.div`
  position: relative;
  background-color: var(--primary9);
  // height: 100px;
  @media (orientation: portrait) {
    height: 70vh;
  }
`;
const HeroSectionStyles = {
  Wrapper,
  Content,
  Visual,
  VisualImg
};

export default HeroSectionStyles;
