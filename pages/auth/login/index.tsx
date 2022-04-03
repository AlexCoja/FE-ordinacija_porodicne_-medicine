import { Guest } from '@/components/ThemeComponents/Guest';
import BaseLayout from '@/layouts/BaseLayout';
import { LoginContent } from '@/components/AuthComponents/LoginContent';

function LoginPage() {
  return <LoginContent />;
}

LoginPage.getLayout = (page) => (
  <Guest>
    <BaseLayout>{page}</BaseLayout>
  </Guest>
);

export default LoginPage;
