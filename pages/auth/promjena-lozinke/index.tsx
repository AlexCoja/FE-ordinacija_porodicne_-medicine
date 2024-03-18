import { Guest } from '@/components/ThemeComponents/Guest';
import BaseLayout from '@/layouts/BaseLayout';
import ChangePassword from '@/components/AuthComponents/ChangePassword';

function PromjenaLozinke() {
  return <ChangePassword />;
}

PromjenaLozinke.getLayout = (page) => (
  <Guest>
    <BaseLayout>{page}</BaseLayout>
  </Guest>
);
export default PromjenaLozinke;
