import Head from 'next/head';

// Layouts //
import ExtendedSidebarLayout from 'src/layouts/ExtendedSidebarLayout';
import { Authenticated } from '@/components/ThemeComponents/Authenticated';

// Components //
import { UserDashboardContent } from '@/components/Dashboards/UserDashboardContent';

function UserDashboard() {
  return (
    <>
      <Head>
        <title>User Dashboard | Dexstar</title>
      </Head>
      <UserDashboardContent />
    </>
  );
}

UserDashboard.getLayout = (page) => (
  <Authenticated>
    <ExtendedSidebarLayout>{page}</ExtendedSidebarLayout>
  </Authenticated>
);

export default UserDashboard;
