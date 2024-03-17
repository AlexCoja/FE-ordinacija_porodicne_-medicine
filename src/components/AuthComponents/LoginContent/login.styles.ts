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
      padding: 40px 20px 20px 20px;
    `
);

const InnerWrapper = styled(Container)();

const CardWrapper = styled(Card)`
  background-color: #000;
  /* box-shadow: 0 4px 32px 4px rgba(49, 239, 167, 0.3); */
  background: var(--gradientRedToPurple);
  border-radius: 0;
  position: relative;
  z-index: 1;
  color: #fff;
  padding: 20px 60px;
  cursor: pointer;
  margin-bottom: 60px;

  &::after {
    content: '';
    position: absolute;
    inset: 2px;
    background-color: #000;
    z-index: -1;
  }
`;

const TitleSection = styled(Box)();

const MainTitle = styled(Typography)();

const Subtitle = styled(Typography)`
  color: white;
`;

const CallToActionWrapper = styled(Box)();

const CallToActionText1 = styled(Typography)(
  () => `
padding-right: 4px;
color: white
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
