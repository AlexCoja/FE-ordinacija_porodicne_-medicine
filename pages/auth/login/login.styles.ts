import { Box, Container, Card, styled, Typography } from '@mui/material';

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

const CardWrapper = styled(Card)();

const TitleSection = styled(Box)();

const MainTitle = styled(Typography)();

const Subtitle = styled(Typography)();

const CallToActionWrapper = styled(Box)();

const CallToActionText1 = styled(Typography)(
  () => `
padding-right: 4px
`
);

const LoginStyles = {
  MainContent,
  TopWrapper,
  InnerWrapper,
  CardWrapper,
  TitleSection,
  MainTitle,
  Subtitle,
  CallToActionWrapper,
  CallToActionText1
};

export default LoginStyles;

export const CardWrapperStyleOverride = {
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
