import { Box, Typography, Container, Button, styled } from '@mui/material';
import Head from 'next/head';
import type { ReactElement } from 'react';
import BaseLayout from 'src/layouts/BaseLayout';
import { WelcomeLogo } from '@/components/Home/styles';
import logo from '@/public/medical_logo.png';

import { useTranslation } from 'react-i18next';

const MainContent = styled(Box)(
  () => `
    height: 100%;
    display: flex;
    flex: 1;
    flex-direction: column;
`
);

const TopWrapper = styled(Box)(
  ({ theme }) => `
  display: flex;
  width: 100%;
  flex: 1;
  align-items: center;
  justify-content: center;
  padding: ${theme.spacing(6)};
`
);

function Status404() {
  const { t }: { t: any } = useTranslation();

  return (
    <>
      <Head>
        <title>Status - 404</title>
      </Head>
      <MainContent>
        <TopWrapper>
          <Container maxWidth="md">
            <Box textAlign="center">
              <WelcomeLogo src={logo} alt="..." />
              <Typography variant="h2" sx={{ my: 2 }}>
                {t('404 - Oops! Page not found!')}
              </Typography>
              <Typography
                variant="h4"
                color="text.secondary"
                fontWeight="normal"
                sx={{ mb: 4 }}
              >
                {t(
                  'We could not find the page you are looking for. Please try again or go back to the home page.'
                )}
              </Typography>
            </Box>
            <Container
              maxWidth="sm"
              style={{ display: 'flex', flexDirection: 'column' }}
            >
              <Button href="/" variant="outlined">
                {t('Back to the home page')}
              </Button>
            </Container>
          </Container>
        </TopWrapper>
      </MainContent>
    </>
  );
}

export default Status404;

Status404.getLayout = function getLayout(page: ReactElement) {
  return <BaseLayout>{page}</BaseLayout>;
};
