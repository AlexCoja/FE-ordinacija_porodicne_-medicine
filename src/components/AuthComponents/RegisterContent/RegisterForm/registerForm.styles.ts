import { Button, TextField, Typography, Link, styled } from '@mui/material';

const LinearGradient =
  'linear-gradient( 101deg, rgba(49, 239, 167, 1) 0%, rgba(3, 137, 250, 1) 100% );';

const EmailInput = styled(TextField)();
const PasswordInput = styled(TextField)();
const PasswordConfirm = styled(TextField)();
const TermsAndConditionWrapper = styled(Typography)();
const TermsAndConditionLink = styled(Link)(
  () => `
        padding-left: 5px
`
);
const SubmitButton = styled(Button)();

const RegisterFormStyles = {
  EmailInput,
  PasswordInput,
  PasswordConfirm,
  TermsAndConditionLink,
  TermsAndConditionWrapper,
  SubmitButton
};

export default RegisterFormStyles;

export const ButtonStyleOverride = {
  mt: 3,
  background: LinearGradient,
  borderRadius: 0,
  height: 56
};
