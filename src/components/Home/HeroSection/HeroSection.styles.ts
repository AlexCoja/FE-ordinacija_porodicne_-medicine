import styled from 'styled-components';
import Image from 'next/image';

const Wrapper = styled.div`
  width: 100%;
  height: calc(100vh - 72px);
  display: grid;
  grid-template: auto / 1fr 1fr;
  max-height: 900px;
  @media (orientation: portrait) {
    display: flex;
    flex-direction: column;
    height: auto;
  }
`;

const Content = styled.div`
  display: flex;
  align-items: flex-end;
  padding-bottom: 96px;
  padding-right: 56px;
  @media (orientation: portrait) {
    padding: 0;
    padding-top: 144px;
    padding-bottom: 48px;
  }
`;
const Visual = styled.div`
  position: relative;
  background: rgb(223, 18, 71);
  overflow: hidden;

  background: linear-gradient(
    260deg,
    rgba(223, 18, 71, 0.16) 0%,
    rgba(180, 14, 157, 0) 50%,
    rgba(136, 10, 242, 0.16) 100%
  );
  img {
    object-fit: cover;
    height: 85%;
    bottom: 0;
    position: absolute;
    min-width: 150%;
    transform-origin: bottom;
  }
  @media (orientation: portrait) {
    height: 70vh;
  }
`;

const VisualImg = styled(Image)`
  height: 35vh !important;
  width: auto;
`;

const HeroSectionStyles = {
  Wrapper,
  Content,
  Visual,
  VisualImg
};

export default HeroSectionStyles;
