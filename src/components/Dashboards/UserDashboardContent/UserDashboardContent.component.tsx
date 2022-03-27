import Footer from '@/components/ThemeComponents/Footer';

import PageTitleWrapper from '@/components/ThemeComponents/PageTitleWrapper';
import { KYCBanner } from '@/components/Dashboards/common/KYCBanner';
import PageHeader from '@/components/Dashboards/UserDashboardContent/Dashboard/PageHeader/PageHeader';
import { Instructions } from '@/components/Dashboards/UserDashboardContent/Dashboard/Instructions';
import { DashbaordContentWrapper } from '../common/DashboardContentWrapper';

export const UserDashboardContent = () => {
  return (
    <>
      <PageTitleWrapper>
        <PageHeader />
        <KYCBanner />
      </PageTitleWrapper>
      <DashbaordContentWrapper>
        <Instructions />
      </DashbaordContentWrapper>
      <Footer />
    </>
  );
};
