import Footer from '@/components/ThemeComponents/Footer';

import PageTitleWrapper from '@/components/ThemeComponents/PageTitleWrapper';
import { KYCBanner } from '@/components/Dashboards/common/KYCBanner';
import { PageHeader } from '@/components/Dashboards/common/PageHeader/PageHeader';
import { Instructions } from '@/components/Dashboards/UserDashboardContent/Dashboard/Instructions';
import { DashbaordContentWrapper } from '../common/DashboardContentWrapper';
import { APR } from './Dashboard/APR/APR.component';
import { HeaderCards } from './Dashboard/HeaderCards/HeaderCards';

export const UserDashboardContent = () => {
  return (
    <>
      <PageTitleWrapper>
        <PageHeader />
        <KYCBanner />
      </PageTitleWrapper>

      <DashbaordContentWrapper>
        <HeaderCards />
        <APR />
        <Instructions />
      </DashbaordContentWrapper>
      <Footer />
    </>
  );
};
