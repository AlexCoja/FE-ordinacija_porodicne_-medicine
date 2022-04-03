import Footer from '@/components/ThemeComponents/Footer';
import PageTitleWrapper from '@/components/ThemeComponents/PageTitleWrapper';
import { DashbaordContentWrapper } from '../common/DashboardContentWrapper';
import { PageHeader } from '../common/PageHeader/PageHeader';

export const AdminDashboardContent = () => {
  return (
    <>
      <PageTitleWrapper>
        <PageHeader />
      </PageTitleWrapper>
      <DashbaordContentWrapper>
        {/* <TodaysContributions /> */}
      </DashbaordContentWrapper>
      <Footer />
    </>
  );
};
