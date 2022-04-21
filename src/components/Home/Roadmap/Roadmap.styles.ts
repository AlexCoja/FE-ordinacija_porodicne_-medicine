import styled from 'styled-components';

const Wrapper = styled.div`
  display: grid;
  grid-template: auto / 1fr 1fr;

  @media (orientation: portrait) {
    display: flex;
    flex-direction: column;
  }
`;

const HeadingWrapper = styled.div`
  .roadmap__heading {
    position: sticky;
    top: 96px;
    @media (orientation: portrait) {
      position: relative;
      top: unset;
      margin-bottom: 72px;
    }
  }
`;

const Content = styled.div`
  padding: 56px;
  box-sizing: border-box;
  position: relative;
  @media (orientation: portrait) {
    padding: 32px;
  }
  &::before {
    content: '';
    position: absolute;
    inset: -2px;
    background: var(--gradientRedToPurple);
    z-index: 2;
  }
  &::after {
    content: '';
    position: absolute;
    inset: -16px;
    background: var(--gradientRedToPurple);
    opacity: 0.5;
    filter: blur(100px);
    z-index: 1;
  }
  & > * {
    position: relative;
    z-index: 4;
  }
`;

const Blur = styled.div`
  position: absolute;
  width: 100%;
  height: 100%;
  inset: 0;
  background: var(--primary10);
`;

const ContentItem = styled.div`
  &:not(:last-child) {
    margin-bottom: 56px;
  }
  .roadmap__content-item-heading {
    margin-bottom: 24px;
  }

  ul {
    font-size: 22px;
    font-weight: 500;
    @media (orientation: portrait) {
      font-size: 18px;
    }
  }
`;

export const RoadmapStyles = {
  Wrapper,
  HeadingWrapper,
  Content,
  ContentItem,
  Blur
};
