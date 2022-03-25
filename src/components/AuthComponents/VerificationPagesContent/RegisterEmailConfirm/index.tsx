import React, { useEffect } from 'react';
import Head from 'next/head';
import { useRouter } from 'next/router';

// Hooks //
import { useConfirmEmail } from './hooks';

// Components //
import { VerificationComponent } from '@/components/AuthComponents/common/VerificationComponent';

// Constants //
import {
  REGISTER_EMAIL_CONFIRMED_BODY_TEXT,
  REGISTER_EMAIL_CONFIRMED_HEADER_TITLE,
  REGISTER_EMAIL_CONFIRMED_TITLE
} from './registerEmailConfirm.constants';

// Assets //
import CheckBox from '@mui/icons-material/CheckBox';

function RegisterEmailConfirm() {
  const { query } = useRouter();
  const [activateUser] = useConfirmEmail();

  useEffect(() => {
    activateUser(query.user_id);
  }, []);

  return (
    <>
      <Head>
        <title>{REGISTER_EMAIL_CONFIRMED_HEADER_TITLE}</title>
      </Head>
      <VerificationComponent
        withHeader
        icon={<CheckBox />}
        verificationtype="success"
        title={REGISTER_EMAIL_CONFIRMED_TITLE}
        bodyText={REGISTER_EMAIL_CONFIRMED_BODY_TEXT}
      />
    </>
  );
}

export default RegisterEmailConfirm;
