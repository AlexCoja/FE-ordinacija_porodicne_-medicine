import Head from 'next/head';

import ExtendedSidebarLayout from 'src/layouts/ExtendedSidebarLayout';

/* Components  */
import Footer from '@/components/ThemeComponents/Footer';
import { DashbaordContentWrapper } from '@/components/Dashboards/DashboardContentWrapper';
import { ObavljeniPreglediSadrzaj } from '@/components/Dashboards/ObavljeniPreglediSadrzaj';

function ObavljeniPregledi() {
  return (
    <>
      <Head>
        <title> Obavljeni Pregledi| Ordinacija porodicne medicine </title>
      </Head>
      <DashbaordContentWrapper>
        <ObavljeniPreglediSadrzaj />
      </DashbaordContentWrapper>
      <Footer />
    </>
  );
}

ObavljeniPregledi.getLayout = (page) => (
  <ExtendedSidebarLayout>{page}</ExtendedSidebarLayout>
);

export default ObavljeniPregledi;
