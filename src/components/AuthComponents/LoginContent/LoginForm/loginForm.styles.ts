import {
  Box,
  Button,
  TextField,
  Typography,
  styled,
  Link
} from '@mui/material';

const EmailInput = styled(TextField)(
  () => `
  .MuiInputBase-input {
    border: 1px solid #f1f1f1;
    color: #000;
    background: #fff;
},

  .MuiInputLabel-root.MuiInputLabel-formControl.MuiInputLabel-animated.MuiInputLabel-outlined.MuiFormLabel-root.MuiFormLabel-colorPrimary {
    color: #000
  }

  .MuiInputLabel-root.MuiInputLabel-formControl.MuiInputLabel-animated.MuiInputLabel-outlined.MuiFormLabel-root.MuiFormLabel-colorPrimary.Mui-error {
    color: #FF1943
  }

  .MuiInputBase-input:focus {
    border: 0
  }

  .MuiInputLabel-root.MuiInputLabel-formControl.MuiInputLabel-animated.MuiInputLabel-outlined.MuiFormLabel-root.MuiFormLabel-colorPrimary.MuiInputLabel-shrink.Mui-focused {
    display: block;
  }

  .MuiInputLabel-root.MuiInputLabel-formControl.MuiInputLabel-animated.MuiInputLabel-outlined.MuiFormLabel-root.MuiFormLabel-colorPrimary.MuiFormLabel-filled {
    display: none;
  }
`
);

const PasswordInput = styled(TextField)(
  () => `
    .MuiInputBase-input {
        border: 1px solid #f1f1f1;
        color: #000;
        background: #fff;
    },

    .MuiInputLabel-root.MuiInputLabel-formControl.MuiInputLabel-animated.MuiInputLabel-outlined.MuiFormLabel-root.MuiFormLabel-colorPrimary {
      color: #000
    }

    .MuiInputLabel-root.MuiInputLabel-formControl.MuiInputLabel-animated.MuiInputLabel-outlined.MuiFormLabel-root.MuiFormLabel-colorPrimary.Mui-error {
      color: #FF1943
    }

    .MuiInputBase-input:focus {
      border: 0
    }

    .MuiInputLabel-root.MuiInputLabel-formControl.MuiInputLabel-animated.MuiInputLabel-outlined.MuiFormLabel-root.MuiFormLabel-colorPrimary.MuiInputLabel-shrink.Mui-focused {
      display: block;
    }

    .MuiInputLabel-root.MuiInputLabel-formControl.MuiInputLabel-animated.MuiInputLabel-outlined.MuiFormLabel-root.MuiFormLabel-colorPrimary.MuiFormLabel-filled {
      display: none;
    }
`
);
const FormCheckWrapper = styled(Box)();
const TermsAndConditionText = styled(Typography)();
const LostPasswordText = styled(Typography)();
const TermsAndConditionLink = styled(Link)(
  () => `
    padding-left: 5px;
`
);
const SubmitButton = styled(Button)`
  margin: 1.5rem 0;
`;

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
  'linear-gradient( 101deg, rgba(49, 239, 167, 1) 0%, rgba(3, 137, 250, 1) 100% );';

export const SubmitButtonStyleOverride = {
  mt: 4,
  background: LinearGradient,
  borderRadius: 0,
  height: 56
};
