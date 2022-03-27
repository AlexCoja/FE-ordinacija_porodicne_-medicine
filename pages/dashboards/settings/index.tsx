import Head from 'next/head';

import ExtendedSidebarLayout from 'src/layouts/ExtendedSidebarLayout';
import { Authenticated } from '@/components/ThemeComponents/Authenticated';

import { SettingsContent } from '@/components/Dashboards/common/SettingsContent';
import Footer from '@/components/ThemeComponents/Footer';
import { DashbaordContentWrapper } from '@/components/Dashboards/common/DashboardContentWrapper';

function Settings() {
  return (
    <>
      <Head>
        <title> Settings | Dexstar</title>
      </Head>

      <DashbaordContentWrapper>
        <SettingsContent />
      </DashbaordContentWrapper>
      <Footer />
    </>
  );
}

Settings.getLayout = (page) => (
  <Authenticated>
    <ExtendedSidebarLayout>{page}</ExtendedSidebarLayout>
  </Authenticated>
);

export default Settings;
