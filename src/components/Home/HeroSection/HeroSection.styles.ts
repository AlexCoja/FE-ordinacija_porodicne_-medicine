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
  justify-content: flex-end;
  flex-direction: column;
  gap: 16px;
  padding-bottom: 96px;
  margin-bottom: 70px; //TODO: When returning GREEN MINING section remove margin-bottom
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
    rgba(3, 137, 250, 0.2) 0%,
    rgba(3, 137, 250, 0) 50%,
    rgba(49, 239, 167, 0.15) 100%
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
