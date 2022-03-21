import styled from 'styled-components';

const Wrapper = styled.div`
  order: 1;
  margin-bottom: 48px;
  @media (min-width: 1100px) {
    order: 2;
    margin: 0;
  }
`;

const SignBtn = styled.a`
  color: var(--primary1);
  font-size: 16px;
  font-weight: 700;
  cursor: pointer;
  font-weight: 600;
  &:not(:last-child) {
    margin-right: 16px;
  }
  &:nth-child(2) {
    border: 1px solid var(--primary1);
    padding: 8px 24px;
  }
`;
export const HeaderAccStyles = { SignBtn, Wrapper };
