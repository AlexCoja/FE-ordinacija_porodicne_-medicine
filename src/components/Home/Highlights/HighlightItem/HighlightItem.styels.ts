import styled from 'styled-components';

const Wrapper = styled.div`
  padding: 32px;
  height: 220px;
  display: flex;
  flex-direction: column;
  justify-content: space-between;
  background-color: var(--primary8);
  position: relative;
  z-index: 1;
  &::after {
    content: '';
    position: absolute;
    inset: 2px;
    background-color: var(--primary10);
    z-index: -1;
  }
  &:hover {
    background: var(--gradientRedToPurple);
    box-shadow: 0 4px 32px 4px rgba(49, 239, 167, 0.3);
  }
`;

const Heading = styled.h5`
  font-size: 20px;
  font-weight: 600;
`;

const Icon = styled.div`
  width: 48px;
  height: 48px;
  position: relative;
  // background: var(--gradientRedToTransparent);
  background: var(--gradientRedToPurple);
  transform: translateX(0);
  display: grid;
  place-items: center;
  img {
    z-index: 99;
    position: relative;
    width: 24px;
    height: 24px;
  }
  &::after {
    content: '';
    position: absolute;
    inset: 2px;
    background-color: var(--primary10);
  }
`;

export const HighlightItemStyles = {
  Wrapper,
  Heading,
  Icon
};
