import { Guest } from '@/components/ThemeComponents/Guest';
import BaseLayout from '@/layouts/BaseLayout';
import ChangePassword from '@/components/AuthComponents/ChangePassword';

function ChangePasswordPage() {
  return <ChangePassword />;
}

ChangePasswordPage.getLayout = (page) => (
  <Guest>
    <BaseLayout>{page}</BaseLayout>
  </Guest>
);

export default ChangePasswordPage;
