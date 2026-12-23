import Head from 'next/head';

import ExtendedSidebarLayout from 'src/layouts/ExtendedSidebarLayout';

/* Components  */
import Footer from '@/components/ThemeComponents/Footer';
import { DashboardContentWrapper } from '@/components/Dashboards/DashboardContentWrapper';
import { DoctorsContent } from '@/components/Dashboards/DoctorsContent';
import { Authenticated } from '@/components/ThemeComponents/Authenticated';

function Doctors() {
  return (
    <>
      <Head>
        <title> Doctors | Family Medicine Practice </title>
      </Head>
      <DashboardContentWrapper>
        <DoctorsContent />
      </DashboardContentWrapper>
      <Footer />
    </>
  );
}

Doctors.getLayout = (page) => (
  <Authenticated>
    <ExtendedSidebarLayout>{page}</ExtendedSidebarLayout>
  </Authenticated>
);

export default Doctors;
