import Head from 'next/head';

import ExtendedSidebarLayout from 'src/layouts/ExtendedSidebarLayout';
import { Authenticated } from '@/components/ThemeComponents/Authenticated';

import Footer from '@/components/ThemeComponents/Footer';
import { DashbaordContentWrapper } from '@/components/Dashboards/common/DashboardContentWrapper';
import { ChangePassword } from '@/components/Dashboards/common/ChangePassword';

function TwoFactorSettings() {
  return (
    <>
      <Head>
        <title> Change Password | Dexstar</title>
      </Head>

      <DashbaordContentWrapper>
        <ChangePassword />
      </DashbaordContentWrapper>
      <Footer />
    </>
  );
}

TwoFactorSettings.getLayout = (page) => (
  <Authenticated>
    <ExtendedSidebarLayout>{page}</ExtendedSidebarLayout>
  </Authenticated>
);

export default TwoFactorSettings;
