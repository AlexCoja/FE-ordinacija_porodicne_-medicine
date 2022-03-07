import {
  Box,
  Button,
  TextField,
  Typography,
  styled,
  Link
} from '@mui/material';

const EmailInput = styled(TextField)();
const PasswordInput = styled(TextField)();
const FormCheckWrapper = styled(Box)();
const TermsAndConditionText = styled(Typography)();
const LostPasswordText = styled(Typography)();
const TermsAndConditionLink = styled(Link)(
  () => `
    padding-left: 5px;
`
);
const SubmitButton = styled(Button)();

const LoginFormStyles = {
  EmailInput,
  PasswordInput,
  FormCheckWrapper,
  TermsAndConditionText,
  TermsAndConditionLink,
  SubmitButton,
  LostPasswordText
};

export default LoginFormStyles;

const LinearGradient =
  'linear-gradient(90.6deg, #880AF2 6.51%, #DF1249 96.23%);';

export const SubmitButtonStyleOverride = {
  mt: 4,
  background: LinearGradient,
  borderRadius: 0,
  height: 56
};
