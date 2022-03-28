import React from 'react';
import ButtonPrimaryStyles from './ButtonPrimary.styles';

export const ButtonPrimary = (props) => {
  return (
    <ButtonPrimaryStyles href={props.href} target={props.target}>
      {props.children}
    </ButtonPrimaryStyles>
  );
};
