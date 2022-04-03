import {
  Avatar,
  Box,
  Container,
  Card,
  styled,
  Typography,
  Button
} from '@mui/material';
import { VerifcationComponentProps } from './verification.types';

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

const TopWrapper = styled(Box)(
  () => `
      display: flex;
      width: 100%;
      flex: 1;
      padding: 150px 20px 20px 20px;
    `
);

const InnerWrapper = styled(Container)();
const CardWrapper = styled(Card)(
  () => `
        display: flex;
        flex-direction: column;
        justify-content: center;
        align-items: center;`
);
const MainTitle = styled(Typography)();
const BodyText = styled(Typography)();
const IconWrapper = styled(Box)();

const AvatarWrapper = styled(Avatar)<VerifcationComponentProps>(
  ({ theme, verificationtype }) => `
        background-color: ${
          verificationtype === 'info'
            ? theme.colors.info.lighter
            : verificationtype === 'error'
            ? theme.colors.error.lighter
            : theme.colors.success.lighter
        };
        color: ${
          verificationtype === 'info'
            ? theme.palette.info.main
            : verificationtype === 'error'
            ? theme.colors.error.main
            : theme.palette.success.main
        };
        width: ${theme.spacing(7)};
        height: ${theme.spacing(7)};
  
        .MuiSvgIcon-root {
          font-size: ${theme.typography.pxToRem(30)};
          margin-left: 1.5px;
        }
  `
);

const CustomButton = styled(Button)();

const VerifcationComponentStyles = {
  MainContent,
  CustomButton,
  TopWrapper,
  InnerWrapper,
  CardWrapper,
  MainTitle,
  BodyText,
  IconWrapper,
  AvatarWrapper
};

export default VerifcationComponentStyles;

export const CardWrapperStyleOverride = {
  mt: 3,
  px: 4,
  pt: 5,
  pb: 3
};

export const MainTitleStyleOverride = {
  mb: 3
};

export const BodyTextStyleOverride = {
  mb: 7
};

export const IconWrapperStyleOverride = {
  px: 4,
  pb: 4
};

export const ButtonStyleOverride = {
  mt: 3,
  mb: 1,
  background: LinearGradient,
  borderRadius: 0,
  height: 56
};
