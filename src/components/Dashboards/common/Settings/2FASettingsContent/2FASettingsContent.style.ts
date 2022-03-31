import {
  Box,
  Card,
  Typography,
  Container,
  Dialog,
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

const MainWrapper = styled(Container)();
const FormWrapper = styled(Card)();
const MainTitleWrapper = styled(Box)();
const MainTitle = styled(Typography)();
const Subtitle = styled(Typography)();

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
  QRCode
};

export default TwoFactorVerificationStyles;

export const ButtonStyleOverride = {
  mt: 3,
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
  mb: 3,
  px: 4
};

export const QRCodeStyleOverride = {
  mx: 15
};
