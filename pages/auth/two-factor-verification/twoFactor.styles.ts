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
    'linear-gradient(90.6deg, #880AF2 6.51%, #DF1249 96.23%);';
  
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
  const EmailInput = styled(TextField)();
  const RecoveryButton = styled(Button)();
  
  const FooterWrapper = styled(Box)();
  const FooterText1 = styled(Typography)();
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
  