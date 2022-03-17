import styled from 'styled-components';

const Wrapper = styled.div`
  width: 40px;
  height: 40px;
  background-color: var(--primary10);
  position: relative;
  z-index: 10000;
  display: grid;
  place-items: center;
  border: 1px solid var(--primary9);
  cursor: pointer;
  justify-self: flex-end;
  align-self: center;
  @media (min-width: 1100px) {
    display: none;
  }
`;

const Inner = styled.div`
  width: 76%;
  height: 18px;
  position: relative;
  display: flex;
  flex-direction: column;
  justify-content: space-between;
`;

const Line = styled.div`
  width: 100%;
  height: 2px;
  background-color: var(--primary1);
`;

export const HeaderMobileTriggerStyles = {
  Wrapper,
  Inner,
  Line
};
