import Head from 'next/head';

import ExtendedSidebarLayout from 'src/layouts/ExtendedSidebarLayout';
import { Authenticated } from '@/components/ThemeComponents/Authenticated';
import { UserTransactionsContent } from '@/components/Dashboards/UserDashboardContent/UserTransactionsContent';
import { DashbaordContentWrapper } from '@/components/Dashboards/common/DashboardContentWrapper';
import Footer from '@/components/ThemeComponents/Footer';

function UserTransaction() {
  return (
    <>
      <Head>
        <title> User Transactions | Dexstar</title>
      </Head>

      <DashbaordContentWrapper>
        <UserTransactionsContent />
      </DashbaordContentWrapper>
      <Footer />
    </>
  );
}

UserTransaction.getLayout = (page) => (
  <Authenticated>
    <ExtendedSidebarLayout>{page}</ExtendedSidebarLayout>
  </Authenticated>
);

export default UserTransaction;
