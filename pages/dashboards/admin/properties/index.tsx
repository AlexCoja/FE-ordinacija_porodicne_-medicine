import { useEffect } from 'react';
import jwtDecode from 'jwt-decode';

import router from 'next/router';
import Head from 'next/head';

import ExtendedSidebarLayout from 'src/layouts/ExtendedSidebarLayout';
import { Authenticated } from '@/components/ThemeComponents/Authenticated';

import { AccessTokenData } from '@/common/types';
import { DashbaordContentWrapper } from '@/components/Dashboards/common/DashboardContentWrapper';
import Footer from '@/components/ThemeComponents/Footer';
import { PropertiesContent } from '@/components/Dashboards/AdminDashboardContent/PropertiesContent';

function PropertiesPage() {
  useEffect(() => {
    const accessToken = localStorage.getItem('accessToken');
    const currentUser: AccessTokenData = jwtDecode(accessToken);
    if (accessToken) {
      if (currentUser.role === 'User' || currentUser.role === 'AdminReader') {
        router.push('/404');
      }
    }
  }, []);

  return (
    <>
      <Head>
        <title> Properties | Dexstar</title>
      </Head>

      <DashbaordContentWrapper>
        <PropertiesContent />
      </DashbaordContentWrapper>
      <Footer />
    </>
  );
}

PropertiesPage.getLayout = (page) => (
  <Authenticated>
    <ExtendedSidebarLayout>{page}</ExtendedSidebarLayout>
  </Authenticated>
);

export default PropertiesPage;
