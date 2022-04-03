import { Guest } from '@/components/ThemeComponents/Guest';
import BaseLayout from '@/layouts/BaseLayout';
import { BannedUserContent } from '@/components/AuthComponents/VerificationPagesContent/BannedUserContent';

function BannedUserPage() {
  return <BannedUserContent />;
}

BannedUserPage.getLayout = (page) => (
  <Guest>
    <BaseLayout>{page}</BaseLayout>
  </Guest>
);

export default BannedUserPage;
