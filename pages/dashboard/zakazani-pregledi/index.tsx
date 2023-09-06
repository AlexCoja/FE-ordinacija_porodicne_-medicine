import { useEffect } from 'react';
import router from 'next/router';
import Head from 'next/head';
import jwtDecode from 'jwt-decode';

import ExtendedSidebarLayout from 'src/layouts/ExtendedSidebarLayout';
import { Authenticated } from '@/components/ThemeComponents/Authenticated';

/* Components  */
import Footer from '@/components/ThemeComponents/Footer';
import { DashbaordContentWrapper } from '@/components/Dashboards/common/DashboardContentWrapper';
import { AddressPoolContent } from '@/components/Dashboards/AdminDashboardContent';

/* Types */
import { AccessTokenData } from '@/common/types';

function AddressPool() {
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
        <title> Address Pool | Dexstar</title>
      </Head>
      <DashbaordContentWrapper>
        <AddressPoolContent />
      </DashbaordContentWrapper>
      <Footer />
    </>
  );
}

AddressPool.getLayout = (page) => (
  <Authenticated>
    <ExtendedSidebarLayout>{page}</ExtendedSidebarLayout>
  </Authenticated>
);

export default AddressPool;
