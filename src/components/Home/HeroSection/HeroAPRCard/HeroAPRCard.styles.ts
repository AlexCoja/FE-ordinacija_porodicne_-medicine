import styled from 'styled-components';

const Wrapper = styled.div`
  width: 100%;
  max-width: 300px;
  height: auto;
  padding: 32px 24px;
  border: 2px solid white;
  border-radius: 12px;
  text-align: center;
  display: flex;
  flex-direction: column;
  gap: 6px;
  margin-top: 24px;
`;

const Heading = styled.h6`
  font-size: 26px;
  color: white;
  line-height: 110%;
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
