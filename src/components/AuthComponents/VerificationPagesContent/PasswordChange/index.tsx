import React from 'react';
import Head from 'next/head';

// Components //
import BaseLayout from 'src/layouts/BaseLayout';
import { Guest } from '@/components/ThemeComponents/Guest';
import { VerificationComponent } from '@/components/AuthComponents/common/VerificationComponent';

// Constants //
import {
  PASSWORD_CHANGE_BODY_TEXT,
  PASSWORD_CHANGE_HEADER_TITLE,
  PASSWORD_CHANGE_TITLE
} from './passwordChange.constants';

// Assets //
import CheckBox from '@mui/icons-material/CheckBox';

function ChangePasswordVerification() {
  return (
    <>
      <Head>
        <title>{PASSWORD_CHANGE_HEADER_TITLE}</title>
      </Head>
      <VerificationComponent
        icon={<CheckBox />}
        verificationType="success"
        title={PASSWORD_CHANGE_TITLE}
        bodyText={PASSWORD_CHANGE_BODY_TEXT}
      />
    </>
  );
}

ChangePasswordVerification.getLayout = (page) => (
  <Guest>
    <BaseLayout>{page}</BaseLayout>
  </Guest>
);

export default ChangePasswordVerification;
