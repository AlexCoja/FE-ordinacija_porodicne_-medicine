import Head from 'next/head';

import ExtendedSidebarLayout from 'src/layouts/ExtendedSidebarLayout';

/* Components  */
import Footer from '@/components/ThemeComponents/Footer';
import { DashbaordContentWrapper } from '@/components/Dashboards/DashboardContentWrapper';
import { SestreSadrzaj } from '@/components/Dashboards/SestreSadrzaj';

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
  <ExtendedSidebarLayout>{page}</ExtendedSidebarLayout>
);

export default Sestre;
