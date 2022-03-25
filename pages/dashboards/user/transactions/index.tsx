import Head from 'next/head';

import ExtendedSidebarLayout from 'src/layouts/ExtendedSidebarLayout';
import { Authenticated } from '@/components/ThemeComponents/Authenticated';
import UserTransactionContent from '@/components/Dashboards/UserDashboard/UserTransactionsContent';

function UserTransaction() {
  return (
    <>
      <Head>
        <title> User transactions | Dexstar</title>
      </Head>

      <UserTransactionContent />
    </>
  );
}

UserTransaction.getLayout = (page) => (
  <Authenticated>
    <ExtendedSidebarLayout>{page}</ExtendedSidebarLayout>
  </Authenticated>
);

export default UserTransaction;
