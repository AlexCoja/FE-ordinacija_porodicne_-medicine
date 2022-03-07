import {
  Box,
  Button,
  TextField,
  Typography,
  styled,
  Link
} from '@mui/material';

export const LinearGradient =
  'linear-gradient(90.6deg, #880AF2 6.51%, #DF1249 96.23%);';

const EmailInput = styled(TextField)();
const PasswordInput = styled(TextField)();
const FormCheckWrapper = styled(Box)();
const TermsAndConditionText = styled(Typography)();
const LostPasswordText = styled(Typography)();
const TermsAndConditionLink = styled(Link)();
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
