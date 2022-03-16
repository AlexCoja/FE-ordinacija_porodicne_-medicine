import Head from 'next/head';

import ExtendedSidebarLayout from 'src/layouts/ExtendedSidebarLayout';
import { Authenticated } from '@/components/ThemeComponents/Authenticated';

import AccountSecurity from '@/content/Dashboards/Crypto/AccountSecurity';

function UserSettings() {
  return (
    <>
      <Head>
        <title>User Settings | Dexstar</title>
      </Head>
      <AccountSecurity />
    </>
  );
}

UserSettings.getLayout = (page) => (
  <Authenticated>
    <ExtendedSidebarLayout>{page}</ExtendedSidebarLayout>
  </Authenticated>
);

export default UserSettings;
