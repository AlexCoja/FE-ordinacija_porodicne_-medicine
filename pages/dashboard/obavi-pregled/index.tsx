import Head from 'next/head';

import ExtendedSidebarLayout from 'src/layouts/ExtendedSidebarLayout';

/* Components  */
import Footer from '@/components/ThemeComponents/Footer';
import { DashbaordContentWrapper } from '@/components/Dashboards/DashboardContentWrapper';
import { ObaviPregledSadrzaj } from '@/components/Dashboards/ObaviPregledSadrzaj';

function ObaviPregled() {
  return (
    <>
      <Head>
        <title> Obavi Pregled| Ordinacija porodicne medicine </title>
      </Head>
      <DashbaordContentWrapper>
        <ObaviPregledSadrzaj />
      </DashbaordContentWrapper>
      <Footer />
    </>
  );
}

ObaviPregled.getLayout = (page) => (
  <ExtendedSidebarLayout>{page}</ExtendedSidebarLayout>
);

export default ObaviPregled;
