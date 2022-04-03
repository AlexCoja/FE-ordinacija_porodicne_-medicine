import React from 'react';
import Head from 'next/head';

// Components //
import BaseLayout from 'src/layouts/BaseLayout';
import { Guest } from '@/components/ThemeComponents/Guest';
import { VerificationComponent } from '@/components/AuthComponents/common/VerificationComponent';

// Constants //
import {
  REGISTER_VERIFICATION_BODY_TEXT,
  REGISTER_VERIFICATION_HEADER_TITLE,
  REGISTER_VERIFICATION_TITLE
} from './registerVerification.constants';

// Assets //
import EmojiEmotionsOutlined from '@mui/icons-material/EmojiEmotionsOutlined';

function RegisterVerification() {
  return (
    <>
      <Head>
        <title>{REGISTER_VERIFICATION_HEADER_TITLE}</title>
      </Head>
      <VerificationComponent
        withHeader
        icon={<EmojiEmotionsOutlined />}
        verificationtype="info"
        title={REGISTER_VERIFICATION_TITLE}
        bodyText={REGISTER_VERIFICATION_BODY_TEXT}
      />
    </>
  );
}

RegisterVerification.getLayout = (page) => (
  <Guest>
    <BaseLayout>{page}</BaseLayout>
  </Guest>
);

export default RegisterVerification;
