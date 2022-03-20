import Head from 'next/head';

import ExtendedSidebarLayout from 'src/layouts/ExtendedSidebarLayout';
import { Authenticated } from '@/components/ThemeComponents/Authenticated';

import {SettingsContent} from '@/components/Dashboards/SettingsContent';

function UserSettings() {
  return (
    <>
      <Head>
        <title>User Settings | Dexstar</title>
      </Head>
      <SettingsContent />
    </>
  );
}

UserSettings.getLayout = (page) => (
  <Authenticated>
    <ExtendedSidebarLayout>{page}</ExtendedSidebarLayout>
  </Authenticated>
);

export default UserSettings;
