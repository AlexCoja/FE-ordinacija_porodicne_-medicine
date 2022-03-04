import styled from 'styled-components';

const ButtonPrimary = styled.a`
  background: blue;
  padding: 20px 32px;
  color: var(--primary1);
  position: relative;
  background-color: var(--primary10);
  display: inline-block;
  box-sizing: border-box;
  font-size: 17px;
  &::before {
    content: '';
    position: absolute;
    inset: -2px;
    background: white;
    background: var(--gradientRedToTransparent);
    z-index: -1;
  }
`;

export default ButtonPrimary;
