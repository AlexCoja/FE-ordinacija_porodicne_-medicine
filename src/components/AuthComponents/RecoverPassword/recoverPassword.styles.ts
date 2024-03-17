import {
  Box,
  Card,
  TextField,
  Typography,
  Container,
  Link,
  Dialog,
  Button,
  Avatar,
  styled
} from '@mui/material';

const LinearGradient =
  'linear-gradient( 101deg, rgba(49, 239, 167, 1) 0%, rgba(3, 137, 250, 1) 100% );';

const MainContent = styled(Box)(
  () => `
        height: 100%;
        display: flex;
        flex: 1;
        flex-direction: column;
  `
);

const DialogWrapper = styled(Dialog)(
  () => `
        .MuiDialog-paper {
          overflow: visible;
        }
  `
);

const AvatarSuccess = styled(Avatar)(
  ({ theme }) => `
        background-color: ${theme.colors.success.main};
        color: ${theme.palette.success.contrastText};
        width: ${theme.spacing(12)};
        height: ${theme.spacing(12)};
        box-shadow: ${theme.colors.shadows.success};
        top: -${theme.spacing(6)};
        position: absolute;
        left: 50%;
        margin-left: -${theme.spacing(6)};
  
        .MuiSvgIcon-root {
          font-size: ${theme.typography.pxToRem(45)};
        }
  `
);

const MainWrapper = styled(Container)(
  () => `
        padding-top: 125px
`
);
const FormWrapper = styled(Card)`
  background-color: #000;
  /* box-shadow: 0 4px 32px 4px rgba(49, 239, 167, 0.3); */
  background: var(--gradientRedToPurple);
  border-radius: 0;
  position: relative;
  z-index: 1;
  color: #fff;
  padding: 20px 60px;
  cursor: pointer;
  margin-bottom: 30px;

  &::after {
    content: '';
    position: absolute;
    inset: 2px;
    background-color: #000;
    z-index: -1;
  }
`;

const MainTitleWrapper = styled(Box)();
const MainTitle = styled(Typography)();
const Subtitle = styled(Typography)`
  color: white;
`;

const EmailInput = styled(TextField)(
  () => `
  .MuiInputBase-input {
    border: 1px solid #f1f1f1;
    color: #f1f1f1;
    background: #000;
},

  .MuiInputLabel-root.MuiInputLabel-formControl.MuiInputLabel-animated.MuiInputLabel-outlined.MuiFormLabel-root.MuiFormLabel-colorPrimary {
    color: #f1f1f1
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

const RecoveryButton = styled(Button)();

const FooterWrapper = styled(Box)();
const FooterText1 = styled(Typography)`
  color: white;
`;
const FooterLink = styled(Link)();

const DialogInnerWrapper = styled(Box)();
const DialogMainTitle = styled(Typography)();
const DialogButton = styled(Button)();

const RecoverPasswordStyles = {
  MainContent,
  DialogWrapper,
  AvatarSuccess,
  MainWrapper,
  FormWrapper,
  MainTitleWrapper,
  MainTitle,
  Subtitle,
  EmailInput,
  RecoveryButton,
  FooterWrapper,
  FooterText1,
  FooterLink,
  DialogInnerWrapper,
  DialogMainTitle,
  DialogButton
};

export default RecoverPasswordStyles;

export const ButtonStyleOverride = {
  mt: 3,
  background: LinearGradient,
  borderRadius: 0,
  height: 56
};

export const DialogButtonStyleOverride = {
  background: LinearGradient,
  borderRadius: 0,
  height: 56
};

export const FormWrapperStyleOverride = {
  mt: 3,
  p: 4
};

export const MainTitleStyleOverride = {
  mb: 1
};

export const SubtitleStyleOverride = {
  mb: 3
};

export const DialogWrapperStyleOverride = {
  px: 4,
  pb: 4,
  pt: 10
};

export const DialogMainTitleStyleOverride = {
  py: 3,
  px: 10
};
