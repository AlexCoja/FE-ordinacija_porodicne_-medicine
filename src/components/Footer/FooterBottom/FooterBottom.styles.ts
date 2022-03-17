import styled from 'styled-components';

const Wrapper = styled.div`
  width: 100%;
  display: flex;
  justify-content: space-between;
  padding: 32px 0;
  flex-direction: column;
  @media (min-width: 700px) {
    flex-direction: row;
  }
`;
const LinkList = styled.div`
  a {
    font-size: 14px;
    color: var(--primary1);
    margin-top: 16px;
    display: inline-block;
    &:not(:last-child) {
      margin-right: 16px;
    }
    &:hover {
      color: var(--primary5);
    }
    @media (min-width: 700px) {
      font-size: 16px;
      margin-top: 0;
    }
  }
`;
export const FooterBottomStyles = {
  Wrapper,
  LinkList
};
