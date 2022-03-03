import styled from 'styled-components';

const SectionWrapper = styled.section`
  display: flex;
  justify-content: center;
`;
const SectionWrapperInner = styled.section`
  width: 100%;
  max-width: 1248px;
  margin: 0 24px;
  @media (min-width: 750px) {
    margin: 0 48px;
  }
`;
const SectionWrapperStyles = {
  SectionWrapper,
  SectionWrapperInner
};

export default SectionWrapperStyles;
