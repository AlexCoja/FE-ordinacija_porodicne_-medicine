import Head from 'next/head';

// Components //
import { LoginForm } from '@/components/AuthComponents/LoginContent/LoginForm';
import logo from '@/public/medical_logo.png';

// Constants //
import {
  HEADER_TITLE,
  LOGIN_MAIN_TITLE,
  LOGIN_SUBTITLE
} from './login.constants';

// Styles //
import LoginStyles, {
  CardWrapperStyleOverride,
  MainTitleStyleOverride,
  SubtitleStyleOverride
} from './login.styles';
import { WelcomeLogo } from '@/components/Home/styles';

export const LoginContent = () => {
  return (
    <>
      <Head>
        <title>{HEADER_TITLE}</title>
      </Head>

      <LoginStyles.MainContent>
        <LoginStyles.TopWrapper>
          <LoginStyles.InnerWrapper maxWidth="sm">
            <LoginStyles.CardWrapper sx={CardWrapperStyleOverride}>
              <LoginStyles.TitleSection>
                <WelcomeLogo src={logo} alt="..." />
                <LoginStyles.MainTitle variant="h2" sx={MainTitleStyleOverride}>
                  {LOGIN_MAIN_TITLE}
                </LoginStyles.MainTitle>
                <LoginStyles.Subtitle
                  variant="h4"
                  color="text.secondary"
                  fontWeight="normal"
                  sx={SubtitleStyleOverride}
                >
                  {LOGIN_SUBTITLE}
                </LoginStyles.Subtitle>
              </LoginStyles.TitleSection>
              <LoginForm />
            </LoginStyles.CardWrapper>
          </LoginStyles.InnerWrapper>
        </LoginStyles.TopWrapper>
      </LoginStyles.MainContent>
    </>
  );
};
