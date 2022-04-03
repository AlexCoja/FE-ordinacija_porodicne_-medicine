import { Guest } from '@/components/ThemeComponents/Guest';
import BaseLayout from '@/layouts/BaseLayout';
import { RegisterContent } from '@/components/AuthComponents/RegisterContent';

function RegisterPage() {
  return <RegisterContent />;
}

RegisterPage.getLayout = (page) => (
  <Guest>
    <BaseLayout>{page}</BaseLayout>
  </Guest>
);

export default RegisterPage;
