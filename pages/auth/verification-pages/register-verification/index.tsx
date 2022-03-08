import React from 'react';
import Head from 'next/head';

// Components //
import BaseLayout from 'src/layouts/BaseLayout';
import { Guest } from '@/components/ThemeComponents/Guest';
import { VerificationComponent } from '@/components/AuthComponents/VerificationComponent';

// Assets //
import SmileIcon from '@/assets/icons/smileIcon.svg';

// Styles //
import RegisterVerificationStyles from './registerVerification.styles';

function RegisterVerification() {
  return (
    <>
      <Head>
        <title>{'HEADER_TITLE'}</title>
      </Head>
      <RegisterVerificationStyles.Wrapper>
        <VerificationComponent icon={SmileIcon} title="test" bodyText="test" />
      </RegisterVerificationStyles.Wrapper>
    </>
  );
}

RegisterVerification.getLayout = (page) => (
  <Guest>
    <BaseLayout>{page}</BaseLayout>
  </Guest>
);

export default RegisterVerification;
