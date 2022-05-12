import styled from 'styled-components';

const Wrapper = styled.div`
  width: 100%;
  max-width: 300px;
  height: auto;
  padding: 32px 24px;

  border-radius: 12px;
  text-align: center;
  display: flex;
  flex-direction: column;
  gap: 6px;
  margin-top: 24px;
  background: var(--gradientRedToPurpleLTR);
  position: relative;
  z-index: 1;
  &::after {
    content: '';
    position: absolute;
    inset: 2px;
    background-color: var(--primary10);
    z-index: -1;
    border-radius: 12px;
  }
  @media (orientation: portrait) {
    max-width: 100%;
  }
`;

const Heading = styled.h6`
  font-size: 26px;
  color: white;
  line-height: 110%;
  font-weight: 500;
`;

const Subheading = styled.p`
  background: var(--gradientRedToPurpleLTR);
  -webkit-background-clip: text;
  -webkit-text-fill-color: transparent;
  font-size: 16px;
  align-self: center;
  display: inline;
  font-weight: 700;
`;
const Label = styled.div``;
const Amount = styled.div`
  background: var(--gradientRedToPurpleLTR);
  -webkit-background-clip: text;
  -webkit-text-fill-color: transparent;
  font-size: 26px;
  display: inline;
  font-weight: 700;
  align-self: center;
`;

export const HeroAPRCardStyles = {
  Wrapper,
  Heading,
  Subheading,
  Label,
  Amount
};
