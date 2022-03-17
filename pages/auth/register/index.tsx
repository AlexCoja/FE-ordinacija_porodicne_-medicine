import Head from 'next/head';

// Components //
import BaseLayout from 'src/layouts/BaseLayout';
import { Guest } from '@/components/ThemeComponents/Guest';
import { RegisterForm } from '@/components/AuthComponents/RegisterForm';
import Link from '@/components/ThemeComponents/Link';
import { Header } from '@/components/Header';

// Routes //
import { LoginRoute } from '@/common/routes';

// Constants //
import {
  FOOTER_CALL_TO_ACTION_TEXT,
  FOOTER_SIGN_IN_TEXT,
  HEADER_TITLE,
  MAIN_TITLE,
  SUBTITLE
} from './register.constants';

// Styles //
import RegisterStyles, {
  InnerWrapperStyleOverride,
  MainTitleStyleOverride,
  SubtitleStyleOverride
} from './register.styles';

function RegisterBasic() {
  return (
    <>
      <Head>
        <title>{HEADER_TITLE}</title>
      </Head>
      <RegisterStyles.MainContent>
        <Header />
        <RegisterStyles.TopWrapper>
          <RegisterStyles.MainWrapper maxWidth="sm">
            <RegisterStyles.InnerWrapper sx={InnerWrapperStyleOverride}>
              <RegisterStyles.MainTitleWrapper>
                <RegisterStyles.MainTitle
                  variant="h2"
                  sx={MainTitleStyleOverride}x
                >
                  {MAIN_TITLE}
                </RegisterStyles.MainTitle>
                <RegisterStyles.SubTitle
                  variant="h4"
                  color="text.secondary"
                  fontWeight="normal"
                  sx={SubtitleStyleOverride}
                >
                  {SUBTITLE}
                </RegisterStyles.SubTitle>
              </RegisterStyles.MainTitleWrapper>

              <RegisterForm />
              <RegisterStyles.FooterWrapper mt={4}>
                <RegisterStyles.FooterSignInText
                  component="span"
                  variant="subtitle2"
                  color="text.secondary"
                  fontWeight="600"
                >
                  {FOOTER_SIGN_IN_TEXT}
                </RegisterStyles.FooterSignInText>
                <Link href={LoginRoute}>
                  <b>{FOOTER_CALL_TO_ACTION_TEXT}</b>
                </Link>
              </RegisterStyles.FooterWrapper>
            </RegisterStyles.InnerWrapper>
          </RegisterStyles.MainWrapper>
        </RegisterStyles.TopWrapper>
      </RegisterStyles.MainContent>
    </>
  );
}

RegisterBasic.getLayout = (page) => (
  <Guest>
    <BaseLayout>{page}</BaseLayout>
  </Guest>
);

export default RegisterBasic;
