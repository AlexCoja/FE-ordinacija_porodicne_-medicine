import styled from 'styled-components';

const ArrowWrapper = styled.div`
  display: flex;
  justify-content: center;
  & > *:first-child {
    transform: translateY(2px);
  }
`;

const APRPercent = styled.div`
  font-weight: 600;
  font-size: 20px;
`;

export const APRCardStyles = {
  ArrowWrapper,
  APRPercent
};
