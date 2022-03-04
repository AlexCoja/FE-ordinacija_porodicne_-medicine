import styled from 'styled-components';

const Wrapper = styled.div`
  display: grid;
  grid-template: auto / 1fr 1fr;
  padding: 144px 0;
  @media (orientation: portrait) {
    display: flex;
    flex-direction: column;
  }
`;

const HeadingWrapper = styled.div`
  padding-right: 56px;
  @media (orientation: portrait) {
    margin-bottom: 48px;
  }
  h1 {
    font-size: 56px;
    letter-spacing: -0.03em;
    line-height: 120%;
    margin-bottom: 16px;
    @media (orientation: portrait) {
      font-size: 40px;
    }
  }

  p {
    color: var(--primary5);
    font-size: 22px;
  }
`;

const Items = styled.div`
  display: grid;
  grid-template: auto / 1fr 1fr;
  gap: 16px;
  @media (orientation: portrait) {
    display: flex;
    flex-direction: column;
  }
`;

export const HighlightsStyle = {
  Wrapper,
  HeadingWrapper,
  Items
};
