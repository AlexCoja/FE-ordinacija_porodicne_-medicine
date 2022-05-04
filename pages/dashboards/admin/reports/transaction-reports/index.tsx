import Head from 'next/head';
import jwtDecode from 'jwt-decode';
import router from 'next/router';
import { useEffect } from 'react';

// Layouts //
import ExtendedSidebarLayout from 'src/layouts/ExtendedSidebarLayout';
import { Authenticated } from '@/components/ThemeComponents/Authenticated';
import { DashbaordContentWrapper } from '@/components/Dashboards/common/DashboardContentWrapper';
import { TransactionReports } from '@/components/Dashboards/AdminDashboardContent/ReportsContent/TransactionReports/TransactionReports.component';
import Footer from '@/components/ThemeComponents/Footer';

// Types //
import { AccessTokenData } from '@/common/types';

function TransactionReportsPage() {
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
        <title> Transaction Reports | Dexstar</title>
      </Head>

      <DashbaordContentWrapper>
        <TransactionReports />
      </DashbaordContentWrapper>
      <Footer />
    </>
  );
}

TransactionReportsPage.getLayout = (page) => (
  <Authenticated>
    <ExtendedSidebarLayout>{page}</ExtendedSidebarLayout>
  </Authenticated>
);

export default TransactionReportsPage;
