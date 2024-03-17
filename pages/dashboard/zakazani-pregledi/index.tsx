import Head from 'next/head';

import ExtendedSidebarLayout from 'src/layouts/ExtendedSidebarLayout';

/* Components  */
import Footer from '@/components/ThemeComponents/Footer';
import { DashbaordContentWrapper } from '@/components/Dashboards/DashboardContentWrapper';
import { ZakazaniTerminiSadrzaj } from '@/components/Dashboards/ZakazaniTerminiSadrzaj';
import { Authenticated } from '@/components/ThemeComponents/Authenticated';

function ZakazaniPregledi() {
  return (
    <>
      <Head>
        <title> Zakazani Termini | Ordinacija porodicne medicine </title>
      </Head>
      <DashbaordContentWrapper>
        <ZakazaniTerminiSadrzaj />
      </DashbaordContentWrapper>
      <Footer />
    </>
  );
}

ZakazaniPregledi.getLayout = (page) => (
  <Authenticated>
    <ExtendedSidebarLayout>{page}</ExtendedSidebarLayout>
  </Authenticated>
);

export default ZakazaniPregledi;
