import {
  Box,
  Card,
  TextField,
  Typography,
  Container,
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
const CodeInput = styled(TextField)();

const DialogInnerWrapper = styled(Box)();
const DialogMainTitle = styled(Typography)();
const DialogSubtitle = styled(Typography)();
const DialogButton = styled(Button)();

const TwoFactorVerificationStyles = {
  MainContent,
  DialogWrapper,
  AvatarSuccess,
  MainWrapper,
  FormWrapper,
  MainTitleWrapper,
  CodeInput,
  DialogInnerWrapper,
  DialogMainTitle,
  DialogSubtitle,
  DialogButton
};

export default TwoFactorVerificationStyles;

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

export const DialogSubtitleStyleOverride = {
  mb: 3
};

export const DialogSubtitle1StyleOverride = {
  mt: 1,
  textAlign: 'center'
};

export const DialogInfoTitleStyleOverride= {
  mt: 4,
  textAlign: 'center'
};

export const DialogWrapperStyleOverride = {
  px: 4,
  pb: 4,
  pt: 2
};

export const DialogMainTitleStyleOverride = {
  py: 2
};
