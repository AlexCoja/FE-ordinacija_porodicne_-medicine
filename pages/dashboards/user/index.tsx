import { useState } from 'react';
import Head from 'next/head';

// Context //
import { TwoFactorAuthContext } from '@/contexts/TwoFactorAuthContext';

// Layouts //
import ExtendedSidebarLayout from 'src/layouts/ExtendedSidebarLayout';
import { Authenticated } from '@/components/ThemeComponents/Authenticated';

// Components //
import UserDashboardContent from '@/content/DashboardPages/userDashboard';
import jwtDecode from 'jwt-decode';
import { CurrentUser } from '@/services/api/api.types';

function UserDashboard() {
  const jwtToken = localStorage.getItem('accessToken');
  const userInfo: CurrentUser = jwtDecode(jwtToken);

  let isEnabled = userInfo.twoFactorAuth === 'True' ? true : false;

  const [is2FV, set2FV] = useState(isEnabled);

  return (
    <TwoFactorAuthContext.Provider value={{ is2FV, set2FV }}>
      <>
        <Head>
          <title>User Dashboard | Dexstar</title>
        </Head>
        <UserDashboardContent />
      </>
    </TwoFactorAuthContext.Provider>
  );
}

UserDashboard.getLayout = (page) => (
  <Authenticated>
    <ExtendedSidebarLayout>{page}</ExtendedSidebarLayout>
  </Authenticated>
);

export default UserDashboard;
