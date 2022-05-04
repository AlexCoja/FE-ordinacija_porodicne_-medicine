import styled from 'styled-components';

const Ul = styled.ul`
  margin: 0;
  padding: 0;
  flex: 0;
  text-align: left;
  display: flex;
  flex-direction: column;
  align-self: flex-start;
  order: 2;
  & > *:not(:last-child) {
    margin-bottom: 24px;
    margin-right: 20px;
  }
  a {
    --width: 0%;
    color: var(--primary1);
    font-size: 17px;
    font-weight: 600;
    position: relative;
    &::after {
      content: '';
      position: absolute;
      left: 0;
      bottom: -2px;
      width: var(--width);
      height: 2px;
      background: var(--gradientRedToPurpleLTR);
      transition: width ease-out 0.25s;
    }
    &:hover {
      --width: 100%;
    }
    &.active {
      color: var(--primary5);
    }
  }

  @media (min-width: 1100px) {
    flex: 1;
    flex-direction: row;
    justify-content: center;
    text-align: center;
    align-self: center;
    order: 1;
    & > *:not(:last-child) {
      margin-bottom: 0px;
    }
  }
`;

export const HeaderNavStyles = {
  Ul
};
