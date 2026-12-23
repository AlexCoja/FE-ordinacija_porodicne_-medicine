import Head from 'next/head';

import ExtendedSidebarLayout from 'src/layouts/ExtendedSidebarLayout';

/* Components  */
import Footer from '@/components/ThemeComponents/Footer';
import { DashboardContentWrapper } from '@/components/Dashboards/DashboardContentWrapper';
import { PerformExaminationContent } from '@/components/Dashboards/PerformExaminationContent';
import { Authenticated } from '@/components/ThemeComponents/Authenticated';

function PerformExamination() {
  return (
    <>
      <Head>
        <title> New Examination | Family Medicine Practice </title>
      </Head>
      <DashboardContentWrapper>
        <PerformExaminationContent />
      </DashboardContentWrapper>
      <Footer />
    </>
  );
}

PerformExamination.getLayout = (page) => (
  <Authenticated>
    <ExtendedSidebarLayout>{page}</ExtendedSidebarLayout>
  </Authenticated>
);

export default PerformExamination;
