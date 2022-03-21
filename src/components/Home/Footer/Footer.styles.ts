import styled from 'styled-components';

const Main = styled.div`
  display: flex;
  flex-direction: column;
  border-bottom: 2px solid var(--primary1);
  @media (min-width: 700px) {
    display: grid;
    grid-template: auto / 1fr 1fr;
  }
`;

const Logo = styled.div`
  margin-bottom: 72px;
  @media (min-width: 700px) {
    margin-bottom: 96px;
  }
`;

export const FooterStyles = {
  Main,
  Logo
};
