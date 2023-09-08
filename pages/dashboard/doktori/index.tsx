import Head from 'next/head';

import ExtendedSidebarLayout from 'src/layouts/ExtendedSidebarLayout';

/* Components  */
import Footer from '@/components/ThemeComponents/Footer';
import { DashbaordContentWrapper } from '@/components/Dashboards/DashboardContentWrapper';
import { DoktoriSadrzaj } from '@/components/Dashboards/DoktoriSadrzaj';

function Doktori() {
  return (
    <>
      <Head>
        <title> Lista doktora | Ordinacija porodicne medicine </title>
      </Head>
      <DashbaordContentWrapper>
        <DoktoriSadrzaj />
      </DashbaordContentWrapper>
      <Footer />
    </>
  );
}

Doktori.getLayout = (page) => (
  <ExtendedSidebarLayout>{page}</ExtendedSidebarLayout>
);

export default Doktori;
