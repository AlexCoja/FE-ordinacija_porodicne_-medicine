import Footer from '@/components/ThemeComponents/Footer';

import PageTitleWrapper from '@/components/ThemeComponents/PageTitleWrapper';
import { KYCBanner } from '@/components/Dashboards/common/KYCBanner';
import PageHeader from '@/components/Dashboards/UserDashboard/Dashboard/PageHeader/PageHeader';
import { Instructions } from '@/components/Dashboards/UserDashboard/Dashboard/Instructions';

function UserDashboardContent() {
  return (
    <>
      <PageTitleWrapper>
        <PageHeader />
        <KYCBanner />
      </PageTitleWrapper>
      <Instructions />
      <Footer />
    </>
  );
}

export default UserDashboardContent;
