import Head from 'next/head';

import ExtendedSidebarLayout from 'src/layouts/ExtendedSidebarLayout';

/* Components  */
import Footer from '@/components/ThemeComponents/Footer';
import { DashbaordContentWrapper } from '@/components/Dashboards/DashboardContentWrapper';
import { SestreSadrzaj } from '@/components/Dashboards/SestreSadrzaj';
import { Authenticated } from '@/components/ThemeComponents/Authenticated';

function Sestre() {
  return (
    <>
      <Head>
        <title> Lista sestara | Ordinacija porodicne medicine </title>
      </Head>
      <DashbaordContentWrapper>
        <SestreSadrzaj />
      </DashbaordContentWrapper>
      <Footer />
    </>
  );
}

Sestre.getLayout = (page) => (
  <Authenticated>
    <ExtendedSidebarLayout>{page}</ExtendedSidebarLayout>
  </Authenticated>
);

export default Sestre;
