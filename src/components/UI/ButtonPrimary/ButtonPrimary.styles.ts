import styled from 'styled-components';

const ButtonPrimary = styled.a`
  background: blue;
  padding: 20px 32px;
  color: var(--primary1);
  position: relative;
  background: var(--gradientRedToPurpleLTR);
  display: inline-block;
  box-sizing: border-box;
  font-size: 17px;
  z-index: 1;
  transition: all ease-out 0.3s;
  &:hover {
    &::before {
      background: var(--primary9);
    }
  }
  &::before {
    content: '';
    position: absolute;
    inset: 2px;
    background: white;
    background-color: var(--primary10);
    z-index: -1;
  }
`;

export default ButtonPrimary;
