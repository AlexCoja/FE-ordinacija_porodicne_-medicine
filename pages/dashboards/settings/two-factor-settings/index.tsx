import Head from 'next/head';

import ExtendedSidebarLayout from 'src/layouts/ExtendedSidebarLayout';
import { Authenticated } from '@/components/ThemeComponents/Authenticated';

import Footer from '@/components/ThemeComponents/Footer';
import { TwoFactorSettingsContent } from '@/components/Dashboards/common/Settings/2FASettingsContent';
import { DashbaordContentWrapper } from '@/components/Dashboards/common/DashboardContentWrapper';

function TwoFactorSettings() {
  return (
    <>
      <Head>
        <title> Two Factor Settings | Dexstar</title>
      </Head>

      <DashbaordContentWrapper>
        <TwoFactorSettingsContent />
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
