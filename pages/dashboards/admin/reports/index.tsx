import Head from 'next/head';
import jwtDecode from 'jwt-decode';
import router from 'next/router';
import { useEffect } from 'react';

// Layouts //
import ExtendedSidebarLayout from 'src/layouts/ExtendedSidebarLayout';
import { Authenticated } from '@/components/ThemeComponents/Authenticated';
import { ReportsContent } from '@/components/Dashboards/AdminDashboardContent';

// Types //
import { AccessTokenData } from '@/common/types';

function ReportsPage() {
  useEffect(() => {
    const accessToken = localStorage.getItem('accessToken');
    const currentUser: AccessTokenData = jwtDecode(accessToken);
    if (accessToken) {
      if (currentUser.role === 'User') {
        router.push('/404');
      }
    }
  }, []);

  return (
    <>
      <Head>
        <title> Reports | Dexstar</title>
      </Head>
      <ReportsContent />
    </>
  );
}

ReportsPage.getLayout = (page) => (
  <Authenticated>
    <ExtendedSidebarLayout>{page}</ExtendedSidebarLayout>
  </Authenticated>
);

export default ReportsPage;
