import Head from 'next/head';

import ExtendedSidebarLayout from 'src/layouts/ExtendedSidebarLayout';
import { Authenticated } from '@/components/ThemeComponents/Authenticated';

import { SettingsContent } from '@/components/Dashboards/SettingsContent';

function Settings() {
  return (
    <>
      <Head>
        <title> Settings | Dexstar</title>
      </Head>
      <SettingsContent />
    </>
  );
}

Settings.getLayout = (page) => (
  <Authenticated>
    <ExtendedSidebarLayout>{page}</ExtendedSidebarLayout>
  </Authenticated>
);

export default Settings;
