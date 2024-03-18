import styled from 'styled-components';

export const MainWrapper = styled.div`
  display: flex;
  flex: 1;
  flex-direction: column;
  justify-content: center;
  align-items: center;
`;

export const WelcomeLogo = styled.img`
  width: 200px;
  animation: rotation 30s infinite linear;
  margin-bottom: 2rem;

  @keyframes rotation {
    from {
      transform: rotate(0deg);
    }
    to {
      transform: rotate(360deg);
    }
  }
`;
