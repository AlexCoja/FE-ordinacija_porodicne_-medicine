import styled from 'styled-components';

const Wrapper = styled.div`
  display: flex;
  flex-direction: column;
`;

const Label = styled.label`
  font-size: 14px;
  color: black;
  margin-bottom: 8px;
`;

const InputWrapper = styled.div`
  border: 1px solid #e0e0e0;
  display: flex;
  height: 56px;
  border-radius: 4px;
  overflow: hidden;
`;

const Input = styled.input`
  border: 0;
  background: white;
  margin: 0;
  flex: 1;
  height: 100%;
  padding: 0 16px;
  &:focus {
    outline: 0;
  }
`;
export const Styles = {
  Wrapper,
  Label,
  InputWrapper,
  Input
};
