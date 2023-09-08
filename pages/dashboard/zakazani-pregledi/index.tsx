import Head from 'next/head';

import ExtendedSidebarLayout from 'src/layouts/ExtendedSidebarLayout';

/* Components  */
import Footer from '@/components/ThemeComponents/Footer';
import { DashbaordContentWrapper } from '@/components/Dashboards/DashboardContentWrapper';
import { ZakazaniTerminiSadrzaj } from '@/components/Dashboards/ZakazaniTerminiSadrzaj';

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
  <ExtendedSidebarLayout>{page}</ExtendedSidebarLayout>
);

export default ZakazaniPregledi;
