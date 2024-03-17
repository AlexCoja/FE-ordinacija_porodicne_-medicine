import Head from 'next/head';

import ExtendedSidebarLayout from 'src/layouts/ExtendedSidebarLayout';

/* Components  */
import Footer from '@/components/ThemeComponents/Footer';
import { DashbaordContentWrapper } from '@/components/Dashboards/DashboardContentWrapper';
import { PacijentiSadrzaj } from '@/components/Dashboards/PacijentiSadrzaj';
import { Authenticated } from '@/components/ThemeComponents/Authenticated';

function Pacijenti() {
  return (
    <>
      <Head>
        <title> Lista pacijenata | Ordinacija porodicne medicine </title>
      </Head>
      <DashbaordContentWrapper>
        <PacijentiSadrzaj />
      </DashbaordContentWrapper>
      <Footer />
    </>
  );
}

Pacijenti.getLayout = (page) => (
  <Authenticated>
    <ExtendedSidebarLayout>{page}</ExtendedSidebarLayout>
  </Authenticated>
);

export default Pacijenti;
