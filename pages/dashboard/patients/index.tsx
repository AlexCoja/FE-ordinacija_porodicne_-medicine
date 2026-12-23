import Head from 'next/head';

import ExtendedSidebarLayout from 'src/layouts/ExtendedSidebarLayout';

/* Components  */
import Footer from '@/components/ThemeComponents/Footer';
import { DashboardContentWrapper } from '@/components/Dashboards/DashboardContentWrapper';
import { PatientsContent } from '@/components/Dashboards/PatientsContent';
import { Authenticated } from '@/components/ThemeComponents/Authenticated';

function Patients() {
  return (
    <>
      <Head>
        <title> Patients | Family Medicine Practice </title>
      </Head>
      <DashboardContentWrapper>
        <PatientsContent />
      </DashboardContentWrapper>
      <Footer />
    </>
  );
}

Patients.getLayout = (page) => (
  <Authenticated>
    <ExtendedSidebarLayout>{page}</ExtendedSidebarLayout>
  </Authenticated>
);

export default Patients;
