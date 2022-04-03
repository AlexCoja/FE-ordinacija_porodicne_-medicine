import { Guest } from '@/components/ThemeComponents/Guest';
import BaseLayout from '@/layouts/BaseLayout';
import RegisterEmailConfirm from '@/components/AuthComponents/VerificationPagesContent/RegisterEmailConfirm';

function RegisterEmailConfirmPage() {
  return <RegisterEmailConfirm />;
}

RegisterEmailConfirmPage.getLayout = (page) => (
  <Guest>
    <BaseLayout>{page}</BaseLayout>
  </Guest>
);

export default RegisterEmailConfirmPage;
