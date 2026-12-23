import Head from 'next/head';

import ExtendedSidebarLayout from 'src/layouts/ExtendedSidebarLayout';

/* Components  */
import Footer from '@/components/ThemeComponents/Footer';
import { DashboardContentWrapper } from '@/components/Dashboards/DashboardContentWrapper';
import { CompletedExaminationsContent } from '@/components/Dashboards/CompletedExaminationsContent';
import { Authenticated } from '@/components/ThemeComponents/Authenticated';

function CompletedExaminations() {
  return (
    <>
      <Head>
        <title> Completed Examinations | Family Medicine Practice </title>
      </Head>
      <DashboardContentWrapper>
        <CompletedExaminationsContent />
      </DashboardContentWrapper>
      <Footer />
    </>
  );
}

CompletedExaminations.getLayout = (page) => (
  <Authenticated>
    <ExtendedSidebarLayout>{page}</ExtendedSidebarLayout>
  </Authenticated>
);

export default CompletedExaminations;
