import Head from 'next/head';

import ExtendedSidebarLayout from 'src/layouts/ExtendedSidebarLayout';
import { Authenticated } from '@/components/ThemeComponents/Authenticated';
import { UserTransactionsContent } from '@/components/Dashboards/UserDashboard/UserTransactionsContent';

function UserTransaction() {
  return (
    <>
      <Head>
        <title> User Transactions | Dexstar</title>
      </Head>

      <UserTransactionsContent />
    </>
  );
}

UserTransaction.getLayout = (page) => (
  <Authenticated>
    <ExtendedSidebarLayout>{page}</ExtendedSidebarLayout>
  </Authenticated>
);

export default UserTransaction;
