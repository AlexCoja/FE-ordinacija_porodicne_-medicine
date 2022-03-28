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
        align-items: center;
        justify-content: center;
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

const MainWrapper = styled(Container)();
const FormWrapper = styled(Card)();
const MainTitleWrapper = styled(Box)();
const MainTitle = styled(Typography)();
const Subtitle = styled(Typography)();
const PasswordInput = styled(TextField)();
const PasswordConfirm = styled(TextField)();
const OldPassword = styled(TextField)();
const RecoveryButton = styled(Button)();

const DialogInnerWrapper = styled(Box)();
const DialogMainTitle = styled(Typography)();
const DialogButton = styled(Button)();

const ChangePasswordStyles = {
  MainContent,
  DialogWrapper,
  AvatarSuccess,
  MainWrapper,
  FormWrapper,
  MainTitleWrapper,
  MainTitle,
  Subtitle,
  PasswordInput,
  PasswordConfirm,
  OldPassword,
  RecoveryButton,
  DialogInnerWrapper,
  DialogMainTitle,
  DialogButton
};

export default ChangePasswordStyles;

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
  mb: 4,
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
