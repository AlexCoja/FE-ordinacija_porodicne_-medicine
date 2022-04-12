import Head from 'next/head';
import jwtDecode from 'jwt-decode';
import router from 'next/router';
import { useEffect } from 'react';

// Layouts //
import ExtendedSidebarLayout from 'src/layouts/ExtendedSidebarLayout';
import { Authenticated } from '@/components/ThemeComponents/Authenticated';
import { UserReports } from '@/components/Dashboards/AdminDashboardContent';
import { DashbaordContentWrapper } from '@/components/Dashboards/common/DashboardContentWrapper';
import Footer from '@/components/ThemeComponents/Footer';

// Types //
import { AccessTokenData } from '@/common/types';

function UserReportsPage() {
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
        <title> User Reports | Dexstar</title>
      </Head>

      <DashbaordContentWrapper>
        <UserReports />
      </DashbaordContentWrapper>
      <Footer />
    </>
  );
}

UserReportsPage.getLayout = (page) => (
  <Authenticated>
    <ExtendedSidebarLayout>{page}</ExtendedSidebarLayout>
  </Authenticated>
);

export default UserReportsPage;
