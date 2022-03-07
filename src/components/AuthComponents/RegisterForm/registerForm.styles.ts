import { Button, TextField, Typography, Link, styled } from '@mui/material';

const LinearGradient =
  'linear-gradient(90.6deg, #880AF2 6.51%, #DF1249 96.23%);';

const EmailInput = styled(TextField)();
const PasswordInput = styled(TextField)();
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
