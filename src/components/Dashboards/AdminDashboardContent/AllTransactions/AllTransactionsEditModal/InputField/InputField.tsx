import React from 'react';
import { Styles } from './InputField.styles';
import { InputTypes } from './InputField.types';

export const InputField = ({
  initialValue,

  label,
  handler,
  type
}: InputTypes) => {
  return (
    <>
      <Styles.Wrapper>
        <Styles.Label>{label}</Styles.Label>
        <Styles.InputWrapper>
          <Styles.Input
            defaultValue={initialValue}
            onChange={handler}
            type={type}
          />
        </Styles.InputWrapper>
      </Styles.Wrapper>
    </>
  );
};
