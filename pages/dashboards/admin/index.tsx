import Head from 'next/head';

import ExtendedSidebarLayout from 'src/layouts/ExtendedSidebarLayout';
import { Authenticated } from '@/components/ThemeComponents/Authenticated';

import AdminDashboardContent from '@/content/DashboardPages/adminDashboard';

function AdminDashboard() {
  return (
    <>
      <Head>
        <title>Admin Dashboard</title>
      </Head>
      <AdminDashboardContent />
    </>
  );
}

AdminDashboard.getLayout = (page) => (
  <Authenticated>
    <ExtendedSidebarLayout>{page}</ExtendedSidebarLayout>
  </Authenticated>
);

export default AdminDashboard;
