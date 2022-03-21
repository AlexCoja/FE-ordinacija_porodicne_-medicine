import { Guest } from '@/components/ThemeComponents/Guest';
import BaseLayout from '@/layouts/BaseLayout';
import { KYCVerfy } from '@/components/AuthComponents/common/KYCVerfy';

function KYCVerfyPage() {
  return <KYCVerfy />;
}

KYCVerfyPage.getLayout = (page) => (
  <Guest>
    <BaseLayout>{page}</BaseLayout>
  </Guest>
);

export default KYCVerfyPage;
