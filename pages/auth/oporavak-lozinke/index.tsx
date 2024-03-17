import { Guest } from '@/components/ThemeComponents/Guest';
import BaseLayout from '@/layouts/BaseLayout';
import RecoverPassword from '@/components/AuthComponents/RecoverPassword';

function OporavakLozinke() {
  return <RecoverPassword />;
}

OporavakLozinke.getLayout = (page) => (
  <Guest>
    <BaseLayout>{page}</BaseLayout>
  </Guest>
);
export default OporavakLozinke;
