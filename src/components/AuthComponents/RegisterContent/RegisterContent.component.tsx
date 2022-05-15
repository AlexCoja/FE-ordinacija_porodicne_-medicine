import Head from 'next/head';

// Components //
import { RegisterForm } from '@/components/AuthComponents/RegisterContent/RegisterForm';
import Link from '@/components/ThemeComponents/Link';
import { Header } from '@/components/Home/Header';

// Routes //
import { LoginRoute } from '@/common/routes';

// Constants //
import {
  FOOTER_CALL_TO_ACTION_TEXT,
  FOOTER_INFO_TEXT,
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

export const RegisterContent = () => {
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
                  sx={MainTitleStyleOverride}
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
              {/* Card footer */}
              <RegisterStyles.FooterWrapper mt={4}>
                <RegisterStyles.FooterSignInText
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
            {/* Footer help text */}
            <RegisterStyles.FooterWrapper mt={3} textAlign="center">
              <RegisterStyles.FooterSignInText
                variant="subtitle1"
                color="text.secondary"
                fontWeight="500"
                mr={1}
              >
                {FOOTER_INFO_TEXT}
              </RegisterStyles.FooterSignInText>
            </RegisterStyles.FooterWrapper>
          </RegisterStyles.MainWrapper>
        </RegisterStyles.TopWrapper>
      </RegisterStyles.MainContent>
    </>
  );
};
