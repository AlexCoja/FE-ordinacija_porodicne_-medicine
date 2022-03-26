import Head from 'next/head';

import ExtendedSidebarLayout from 'src/layouts/ExtendedSidebarLayout';
import { Authenticated } from '@/components/ThemeComponents/Authenticated';

import { SettingsContent } from '@/components/Dashboards/common/SettingsContent';
import Footer from '@/components/ThemeComponents/Footer';

function Settings() {
  return (
    <>
      <Head>
        <title> Settings | Dexstar</title>
      </Head>
      <SettingsContent />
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
