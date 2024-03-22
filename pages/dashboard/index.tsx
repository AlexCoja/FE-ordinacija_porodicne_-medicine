import Head from 'next/head';

import ExtendedSidebarLayout from 'src/layouts/ExtendedSidebarLayout';

/* Components  */
import Footer from '@/components/ThemeComponents/Footer';
import { DashbaordContentWrapper } from '@/components/Dashboards/DashboardContentWrapper';
import { ZakazaniTerminiSadrzaj } from '@/components/Dashboards/ZakazaniTerminiSadrzaj';
import { Authenticated } from '@/components/ThemeComponents/Authenticated';

function DashboardPerRoleView() {
  return (
    <>
      <Head>
        <title> Dashboard | Ordinacija porodicne medicine </title>
      </Head>
      <DashbaordContentWrapper>
        <ZakazaniTerminiSadrzaj />
      </DashbaordContentWrapper>
      <Footer />
    </>
  );
}

DashboardPerRoleView.getLayout = (page) => (
  <Authenticated>
    <ExtendedSidebarLayout>{page}</ExtendedSidebarLayout>
  </Authenticated>
);

export default DashboardPerRoleView;
