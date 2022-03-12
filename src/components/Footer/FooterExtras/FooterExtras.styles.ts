import styled from 'styled-components';

const Wrapper = styled.div`
  display: flex;
  flex-direction: column;
  gap: 72px;
  padding-bottom: 72px;
  @media (min-width: 700px) {
    padding-left: 96px;
    gap: 96px;
    padding-bottom: 96px;
  }
`;

const LinkList = styled.div`
  display: flex;
  flex-direction: column;
  a {
    color: var(--primary1);
    font-size: 18px;
    font-weight: 700;
    align-self: flex-start;
    @media (min-width: 700px) {
      font-size: 22px;
    }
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
