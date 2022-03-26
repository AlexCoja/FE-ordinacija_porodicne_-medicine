import styled from 'styled-components';

const Hero = styled.div`
  padding: 100px 0 100px 0;
  @media (min-width: 900px) {
    padding: 120px 40% 120px 0;
  }
`;

const ListingWrapper = styled.div`
  display: flex;
  justify-content: center;
  background-color: var(--primary10);
  color: var(--primary1);
  position: relative;
  @media (min-width: 750px) {
  }
`;
const ListingInner = styled.div`
  width: 100%;
  max-width: 1248px;
  margin: 0 24px;
  position: relative;
  padding: 96px 0;
  display: grid;
  grid-template: auto / 1fr;
  gap: 48px;
  @media (min-width: 900px) {
    margin: 0 48px;
    grid-template: auto / 1fr 1fr;
  }
`;

const ListingGradient = styled.div`
  position: absolute;
  left: 0;
  top: 0;
  background: rgb(228, 4, 4);
  background: linear-gradient(
    90deg,
    rgba(228, 4, 4, 1) 0%,
    rgba(110, 7, 240, 1) 33%,
    rgba(189, 0, 255, 1) 66%,
    rgba(38, 165, 192, 1) 100%
  );
  width: 100%;
  height: 500px;
  opacity: 0.24;
  -webkit-mask-image: linear-gradient(
    rgba(0, 0, 0, 0) 0%,
    black 0%,
    black 0%,
    rgba(0, 0, 0, 0) 100%
  );
  /* @media (orientation: portrait) {
    // height: 60%;
} */
`;

export const OurTeamStyles = {
  Hero,
  ListingWrapper,
  ListingInner,
  ListingGradient
};
