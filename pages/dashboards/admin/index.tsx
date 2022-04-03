import { useEffect } from 'react';
import jwtDecode from 'jwt-decode';

import router from 'next/router';
import Head from 'next/head';

import ExtendedSidebarLayout from 'src/layouts/ExtendedSidebarLayout';
import { Authenticated } from '@/components/ThemeComponents/Authenticated';

import { AdminDashboardContent } from '@/components/Dashboards/AdminDashboardContent';
import { AccessTokenData } from '@/common/types';
import { DashbaordContentWrapper } from '@/components/Dashboards/common/DashboardContentWrapper';
import Footer from '@/components/ThemeComponents/Footer';

function AdminDashboard() {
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
        <title>Admin Dashboard | Dexstar</title>
      </Head>

      <DashbaordContentWrapper>
        <AdminDashboardContent />
      </DashbaordContentWrapper>
      <Footer />
    </>
  );
}

AdminDashboard.getLayout = (page) => (
  <Authenticated>
    <ExtendedSidebarLayout>{page}</ExtendedSidebarLayout>
  </Authenticated>
);

export default AdminDashboard;
