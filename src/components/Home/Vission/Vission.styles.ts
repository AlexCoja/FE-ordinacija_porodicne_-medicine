import styled from 'styled-components';

const WrapperTop = styled.div`
  display: grid;
  grid-template: auto / 1fr 1fr;
  margin-bottom: 96px;
  margin-top: 96px;
  position: relative;
  @media (orientation: portrait) {
    display: flex;
    flex-direction: column;
    margin-bottom: 48px;
    margin-top: 64px;
  }
`;

const VissionCTA = styled.div`
  padding-right: 96px;
  *:first-child {
    margin-bottom: 8px;
  }
  a {
    margin-top: 40px;
    @media (orientation: portrait) {
      margin-top: 32px;
    }
  }
  @media (orientation: portrait) {
    padding-right: 0;
    margin-bottom: 40px;
  }
`;

const VissionVisual = styled.div`
  background-color: var(--primary9);
  position: relative;

  img {
    width: 100%;
    display: block;
  }
`;

//overlays with multi gradients
const VissionGradient = styled.div`
  position: absolute;
  left: 0;
  top: -10%;
  background: rgb(228, 4, 4);
  background: linear-gradient(
    90deg,
    rgba(228, 4, 4, 1) 0%,
    rgba(110, 7, 240, 1) 33%,
    rgba(189, 0, 255, 1) 66%,
    rgba(38, 165, 192, 1) 100%
  );
  background: rgb(49, 239, 167);
  background: linear-gradient(
    101deg,
    rgba(49, 239, 167, 1) 0%,
    rgba(66, 94, 237, 1) 34%,
    rgba(49, 239, 167, 1) 70%,
    rgba(3, 137, 250, 1) 100%
  );
  width: 100%;
  height: 120%;
  opacity: 0.24;
  -webkit-mask-image: linear-gradient(
    rgba(0, 0, 0, 0) 0%,
    black 0%,
    black 0%,
    rgba(0, 0, 0, 0) 100%
  );
  -webkit-mask-image: linear-gradient(
    0deg,
    rgba(0, 0, 0, 0) 0%,
    rgba(0, 0, 0, 1) 30%,
    rgba(0, 0, 0, 1) 70%,
    rgba(0, 0, 0, 0) 100%
  );
`;

export const VissionStyles = {
  WrapperTop,
  VissionCTA,
  VissionVisual,
  VissionGradient
};
