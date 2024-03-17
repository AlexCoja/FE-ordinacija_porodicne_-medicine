import Head from 'next/head';

import ExtendedSidebarLayout from 'src/layouts/ExtendedSidebarLayout';

/* Components  */
import Footer from '@/components/ThemeComponents/Footer';
import { DashbaordContentWrapper } from '@/components/Dashboards/DashboardContentWrapper';
import { ObavljeniPreglediSadrzaj } from '@/components/Dashboards/ObavljeniPreglediSadrzaj';
import { Authenticated } from '@/components/ThemeComponents/Authenticated';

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
  <Authenticated>
    <ExtendedSidebarLayout>{page}</ExtendedSidebarLayout>
  </Authenticated>
);

export default ObavljeniPregledi;
