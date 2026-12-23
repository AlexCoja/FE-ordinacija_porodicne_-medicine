import Head from 'next/head';

import ExtendedSidebarLayout from 'src/layouts/ExtendedSidebarLayout';

/* Components  */
import Footer from '@/components/ThemeComponents/Footer';
import { DashboardContentWrapper } from '@/components/Dashboards/DashboardContentWrapper';
import { NursesContent } from '@/components/Dashboards/NursesContent';
import { Authenticated } from '@/components/ThemeComponents/Authenticated';

function Nurses() {
  return (
    <>
      <Head>
        <title> Nurses | Family Medicine Practice </title>
      </Head>
      <DashboardContentWrapper>
        <NursesContent />
      </DashboardContentWrapper>
      <Footer />
    </>
  );
}

Nurses.getLayout = (page) => (
  <Authenticated>
    <ExtendedSidebarLayout>{page}</ExtendedSidebarLayout>
  </Authenticated>
);

export default Nurses;
