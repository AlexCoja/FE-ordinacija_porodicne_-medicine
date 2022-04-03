import { Guest } from '@/components/ThemeComponents/Guest';
import BaseLayout from '@/layouts/BaseLayout';
import { TwoFactorVerification } from '@/components/AuthComponents/TwoFactorVerification';

function TwoFactorVerificationPage() {
  return <TwoFactorVerification />;
}

TwoFactorVerificationPage.getLayout = (page) => (
  <Guest>
    <BaseLayout>{page}</BaseLayout>
  </Guest>
);

export default TwoFactorVerificationPage;
