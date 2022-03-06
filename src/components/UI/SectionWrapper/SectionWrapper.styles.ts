import styled from 'styled-components';
import { SectionWrapperProps } from './SectionWrapper.types';

const SectionWrapper = styled.section<SectionWrapperProps>`
  display: flex;
  justify-content: center;
  background-color: var(--primary10);
  color: var(--primary1);
  position: ${(props) => (props.position ? props.position : '')};
`;
const SectionWrapperInner = styled.div`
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
