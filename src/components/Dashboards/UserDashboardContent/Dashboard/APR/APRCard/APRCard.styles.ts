import styled from 'styled-components';

const ArrowWrapper = styled.div`
  display: flex;
  justify-content: center;
  & > *:first-child {
    transform: translateY(-2px);
  }
`;

export const APRCardStyles = {
  ArrowWrapper
};
