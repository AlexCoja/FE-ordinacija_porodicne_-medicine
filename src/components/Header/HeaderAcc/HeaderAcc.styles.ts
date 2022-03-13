import styled from 'styled-components';

const Wrapper = styled.div`
  order: 1;
  margin-bottom: 48px;
  @media (min-width: 1100px) {
    order: 2;
    margin: 0;
  }
`;

const SignIn = styled.a`
  color: var(--primary1);
  border: 1px solid var(--primary1);
  font-size: 16px;
  font-weight: 700;
  padding: 8px 24px;
  cursor: pointer;
  font-weight: 600;
`;

const SignUp = styled.a`
  color: var(--primary1);
  font-size: 16px;
  font-weight: 700;
  margin-right: 16px;
  cursor: pointer;
  font-weight: 600;
`;
export const HeaderAccStyles = { SignIn, SignUp, Wrapper };
