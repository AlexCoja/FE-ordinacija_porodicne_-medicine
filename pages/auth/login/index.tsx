import Head from 'next/head';

// Components //
import BaseLayout from 'src/layouts/BaseLayout';
import { Guest } from '@/components/ThemeComponents/Guest';
import { LoginForm } from '@/components/AuthComponents/LoginForm';
import Link from '@/components/ThemeComponents/Link';
import { Header } from '@/components/Header';

// Routes //
import { RegisterRoute } from '@/common/routes';

// Constants //
import {
  HEADER_TITLE,
  LOGIN_MAIN_TITLE,
  LOGIN_SUBTITLE,
  REGISTER_CALL_TO_ACTION_TEXT,
  REGISTER_LINK_TEXT
} from './login.constants';

// Styles //
import LoginStyles, {
  CardWrapperStyleOverride,
  MainTitleStyleOverride,
  SubtitleStyleOverride
} from './login.styles';

function LoginBasic() {
  return (
    <>
      <Head>
        <title>{HEADER_TITLE}</title>
      </Head>

      <LoginStyles.MainContent>
        <Header />
        <LoginStyles.TopWrapper>
          <LoginStyles.InnerWrapper maxWidth="sm">
            <LoginStyles.CardWrapper sx={CardWrapperStyleOverride}>
              <LoginStyles.TitleSection>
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
              <LoginStyles.CallToActionWrapper mt={5} mb={2}>
                <LoginStyles.CallToActionText1
                  component="span"
                  variant="subtitle2"
                  color="text.secondary"
                  fontWeight="600"
                >
                  {REGISTER_CALL_TO_ACTION_TEXT}
                </LoginStyles.CallToActionText1>
                <Link href={RegisterRoute}>
                  <b>{REGISTER_LINK_TEXT}</b>
                </Link>
              </LoginStyles.CallToActionWrapper>
            </LoginStyles.CardWrapper>
          </LoginStyles.InnerWrapper>
        </LoginStyles.TopWrapper>
      </LoginStyles.MainContent>
    </>
  );
}

LoginBasic.getLayout = (page) => (
  <Guest>
    <BaseLayout>{page}</BaseLayout>
  </Guest>
);

export default LoginBasic;
