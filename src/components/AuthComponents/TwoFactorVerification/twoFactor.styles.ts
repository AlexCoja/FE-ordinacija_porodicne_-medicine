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
const FormWrapper = styled(Card)();
const MainTitleWrapper = styled(Box)();
const MainTitle = styled(Typography)();
const Subtitle = styled(Typography)();
const CodeInput = styled(TextField)();
const RecoveryButton = styled(Button)();

const FooterWrapper = styled(Box)();
const FooterText1 = styled(Typography)();
const FooterLink = styled(Link)();

const DialogInnerWrapper = styled(Box)();
const DialogMainTitle = styled(Typography)();
const DialogSubtitle = styled(Typography)();
const DialogButton = styled(Button)();

const QRCode = styled('img')(
  () => `
    width: 188px;
    height: 191px;
`
);

const TwoFactorVerificationStyles = {
  MainContent,
  DialogWrapper,
  AvatarSuccess,
  MainWrapper,
  FormWrapper,
  MainTitleWrapper,
  MainTitle,
  Subtitle,
  CodeInput,
  RecoveryButton,
  FooterWrapper,
  FooterText1,
  FooterLink,
  DialogInnerWrapper,
  DialogMainTitle,
  DialogSubtitle,
  DialogButton,
  QRCode
};

export default TwoFactorVerificationStyles;

export const ButtonStyleOverride = {
  mt: 3,
  background: LinearGradient,
  borderRadius: 0,
  height: 56
};

export const DialogButtonStyleOverride = {
  background: LinearGradient,
  borderRadius: 0,
  height: 56,
  mt: 3
};

export const FormWrapperStyleOverride = {
  mt: 3,
  p: 4
};

export const MainTitleStyleOverride = {
  mb: 1
};

export const SubtitleStyleOverride = {
  mb: 3,
  px: 6
};

export const DialogSubtitleStyleOverride = {
  mb: 3
};

export const DialogWrapperStyleOverride = {
  px: 4,
  pb: 4,
  pt: 2
};

export const DialogMainTitleStyleOverride = {
  py: 2
};

export const QRCodeStyleOverride = {
  mx: 15
};
