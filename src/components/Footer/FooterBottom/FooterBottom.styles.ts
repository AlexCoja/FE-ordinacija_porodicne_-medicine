import styled from 'styled-components';

const Wrapper = styled.div`
  width: 100%;
  display: flex;
  justify-content: space-between;
  padding: 32px 0;
`;
const LinkList = styled.div`
  a {
    font-size: 16px;
    color: var(--primary1);
    &:not(:last-child) {
      margin-right: 16px;
    }
    &:hover {
      color: var(--primary5);
    }
  }
`;
export const FooterBottomStyles = {
  Wrapper,
  LinkList
};
