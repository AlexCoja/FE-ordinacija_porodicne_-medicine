import { useEffect } from 'react';
import router from 'next/router';
import Head from 'next/head';
import jwtDecode from 'jwt-decode';

import ExtendedSidebarLayout from 'src/layouts/ExtendedSidebarLayout';
import { Authenticated } from '@/components/ThemeComponents/Authenticated';

import AllTransactionsComponent from '@/components/Dashboards/AdminDashboardContent/AllTransactions/AllTransactions.component';
import Footer from '@/components/ThemeComponents/Footer';
import { DashbaordContentWrapper } from '@/components/Dashboards/common/DashboardContentWrapper';
import { AccessTokenData } from '@/common/types';

function AllTransactions() {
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
        <title> All transactions | Dexstar</title>
      </Head>
      <DashbaordContentWrapper>
        <AllTransactionsComponent />
      </DashbaordContentWrapper>
      <Footer />
    </>
  );
}

AllTransactions.getLayout = (page) => (
  <Authenticated>
    <ExtendedSidebarLayout>{page}</ExtendedSidebarLayout>
  </Authenticated>
);

export default AllTransactions;
