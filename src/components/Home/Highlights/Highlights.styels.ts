import styled from 'styled-components';

const Wrapper = styled.div`
  display: grid;
  grid-template: auto / 1fr 1fr;
  // padding: 144px 0;
  @media (orientation: portrait) {
    display: flex;
    flex-direction: column;
  }
`;

const HeadingWrapper = styled.div`
  padding-right: 56px;
  @media (orientation: portrait) {
    margin-bottom: 48px;
    padding-right: 0;
  }
  .highlights__heading {
    margin-bottom: 16px;
  }
`;

const Items = styled.div`
  display: grid;
  grid-template-columns: repeat(auto-fit, minmax(200px, 1fr));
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
