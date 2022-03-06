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
  padding-right: 48px;
  a {
    margin-top: 32px;
    @media (orientation: portrait) {
      margin-top: 16px;
    }
  }
  @media (orientation: portrait) {
    padding-right: 0;
    margin-bottom: 40px;
  }
`;

const VissionVisual = styled.div`
  height: 25vw;
  background-color: var(--primary9);
  position: relative;
  @media (orientation: portrait) {
    height: 35vw;
  }
`;

const VissionGradient = styled.div`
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
  height: 30vw;
  opacity: 0.24;
  -webkit-mask-image: linear-gradient(rgba(0, 0, 0, 0) 0%, black 0%, black 0%, rgba(0, 0, 0, 0) 100%);
  @media (orientation: portrait) {
      height: 42vw;
  }
}
`;

export const VissionStyles = {
  WrapperTop,
  VissionCTA,
  VissionVisual,
  VissionGradient
};
