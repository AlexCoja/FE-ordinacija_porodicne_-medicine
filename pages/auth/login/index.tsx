import Head from 'next/head';

// Components //
import BaseLayout from 'src/layouts/BaseLayout';
import { Guest } from '@/components/ThemeComponents/Guest';
import { LoginForm } from '@/components/LoginForm';
import Link from '@/components/ThemeComponents/Link';

// Constants //
import {
  HEADER_TITLE,
  LOGIN_MAIN_TITLE,
  LOGIN_SUBTITLE,
  REGISTER_CALL_TO_ACTION_TEXT,
  REGISTER_LINK_TEXT
} from './login.constants';

// Styles //
import LoginStyles from './login.styles';

function LoginBasic() {
  return (
    <>
      <Head>
        <title>{HEADER_TITLE}</title>
      </Head>

      <LoginStyles.MainContent>
        <LoginStyles.TopWrapper>
          <LoginStyles.InnerWrapper maxWidth="sm">
            <LoginStyles.CardWrapper
              sx={{
                mt: 3,
                px: 4,
                pt: 5,
                pb: 3
              }}
            >
              <LoginStyles.TitleSection>
                <LoginStyles.MainTitle
                  variant="h2"
                  sx={{
                    mb: 1
                  }}
                >
                  {LOGIN_MAIN_TITLE}
                </LoginStyles.MainTitle>
                <LoginStyles.Subtitle
                  variant="h4"
                  color="text.secondary"
                  fontWeight="normal"
                  sx={{
                    mb: 3
                  }}
                >
                  {LOGIN_SUBTITLE}
                </LoginStyles.Subtitle>
              </LoginStyles.TitleSection>
              <LoginForm />
              <LoginStyles.CallToActionWrapper my={4}>
                <LoginStyles.CallToActionText1
                  sx={{ paddingRight: 1 }}
                  component="span"
                  variant="subtitle2"
                  color="text.secondary"
                  fontWeight="600"
                >
                  {REGISTER_CALL_TO_ACTION_TEXT}
                </LoginStyles.CallToActionText1>
                <Link href={'/auth/register'}>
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
