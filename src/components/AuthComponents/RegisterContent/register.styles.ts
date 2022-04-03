import { Box, Container, Card, Typography, styled } from '@mui/material';


export const InnerWrapperStyleOverride = {
  mt: 3,
  px: 4,
  pt: 5,
  pb: 3
};

export const MainTitleStyleOverride = {
  mb: 1
};

export const SubtitleStyleOverride = {
  mb: 3
};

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
      padding: 125px 20px 20px 20px;
    `
);

const MainWrapper = styled(Container)();
const InnerWrapper = styled(Card)();
const MainTitleWrapper = styled(Box)();
const MainTitle = styled(Typography)();
const SubTitle = styled(Typography)();
const FooterWrapper = styled(Box)();
const FooterSignInText = styled(Typography)(
  () => `
        padding-right: 4px
      `
);

const RegisterStyles = {
  MainContent,
  TopWrapper,
  MainWrapper,
  InnerWrapper,
  MainTitleWrapper,
  MainTitle,
  SubTitle,
  FooterWrapper,
  FooterSignInText
};

export default RegisterStyles;
