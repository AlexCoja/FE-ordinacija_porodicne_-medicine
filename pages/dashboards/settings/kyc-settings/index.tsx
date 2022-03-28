import Head from 'next/head';

import ExtendedSidebarLayout from 'src/layouts/ExtendedSidebarLayout';
import { Authenticated } from '@/components/ThemeComponents/Authenticated';

import Footer from '@/components/ThemeComponents/Footer';
import { DashbaordContentWrapper } from '@/components/Dashboards/common/DashboardContentWrapper';
import { KYCSettingsContent } from '@/components/Dashboards/common/SettingsContent/KYCSettingsContent';

function KYCSettings() {
  return (
    <>
      <Head>
        <title> KYC Settings | Dexstar</title>
      </Head>

      <DashbaordContentWrapper>
        <KYCSettingsContent />
      </DashbaordContentWrapper>
      <Footer />
    </>
  );
}

KYCSettings.getLayout = (page) => (
  <Authenticated>
    <ExtendedSidebarLayout>{page}</ExtendedSidebarLayout>
  </Authenticated>
);

export default KYCSettings;
