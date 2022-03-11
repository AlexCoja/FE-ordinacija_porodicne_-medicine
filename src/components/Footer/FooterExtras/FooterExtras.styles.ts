import styled from 'styled-components';

const Wrapper = styled.div`
  display: grid;
  gap: 96px;
  background-color: var(--primary10);
  padding-left: 96px;
`;

const LinkList = styled.div`
  display: flex;
  flex-direction: column;
  a {
    color: var(--primary1);
    font-size: 22px;
    font-weight: 700;
    align-self: flex-start;
    &:not(:last-child) {
      margin-bottom: 24px;
    }
    &:hover {
      color: var(--primary5);
    }
  }
`;
export const FooterExtrasStyles = {
  Wrapper,
  LinkList
};
