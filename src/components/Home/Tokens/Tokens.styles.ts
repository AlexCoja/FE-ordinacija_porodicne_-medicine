import styled from 'styled-components';

const Header = styled.div`
  text-align: center;
  max-width: 800px;
  margin: 0 auto;
  margin-bottom: 144px;
  @media (orientation: portrait) {
    margin-bottom: 72px;
  }
  .tokens__header-heading {
    margin-bottom: 16px;
  }
`;

const Items = styled.div`
  max-width: 528px;
  margin: 0 auto;
  position: relative;
  display: grid;
  gap: 144px;
  .tokens__tokens-item {
    margin-bottom: 24px;
  }
  @media (orientation: portrait) {
    gap: 88px;
    padding-left: 24px;
  }
  &::before {
    content: '';
    position: absolute;
    left: -64px;
    width: 1px;
    height: 100%;
    background-color: var(--primary9);
    @media (orientation: portrait) {
      left: 0px;
    }
  }
`;

const GradLine = styled.div`
  width: 2px;
  height: 0px;
  background: var(--gradientRedToPurple);
  position: absolute;
  left: -64px;
  @media (orientation: portrait) {
    left: 0;
  }
  &::before {
    content: '';
    width: 24px;
    height: 100%;
    position: absolute;
    left: -12px;
    top: 0;
    filter: blur(24px);
    background: var(--gradientRedToPurple);
  }
`;

const TokensStyles = {
  Items,
  Header,
  GradLine
};

export default TokensStyles;
