import styled from 'styled-components';

const Wrapper = styled.div`
  display: flex;
  flex-direction: column;
`;

const HeadingWrapper = styled.div`
  text-align: center;
  margin-bottom: 72px;
  @media (orientation: portrait) {
    margin-bottom: 48px;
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
