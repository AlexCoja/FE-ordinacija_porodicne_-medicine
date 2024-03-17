import Head from 'next/head';

import ExtendedSidebarLayout from 'src/layouts/ExtendedSidebarLayout';

/* Components  */
import Footer from '@/components/ThemeComponents/Footer';
import { DashbaordContentWrapper } from '@/components/Dashboards/DashboardContentWrapper';
import { ObaviPregledSadrzaj } from '@/components/Dashboards/ObaviPregledSadrzaj';
import { Authenticated } from '@/components/ThemeComponents/Authenticated';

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
  <Authenticated>
    <ExtendedSidebarLayout>{page}</ExtendedSidebarLayout>
  </Authenticated>
);

export default ObaviPregled;
