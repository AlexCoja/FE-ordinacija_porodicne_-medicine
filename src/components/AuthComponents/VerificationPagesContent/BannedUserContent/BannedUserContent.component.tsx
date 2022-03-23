import React from 'react';
import Head from 'next/head';

// Components //
import { VerificationComponent } from '@/components/AuthComponents/common/VerificationComponent';

// Constants //
import {
  BANNED_USER_CONTACT_INFO,
  BANNED_USER_CONTACT_TEXT,
  BANNED_USER_HEADER_TITLE,
  BANNED_USER_TITLE,
  BANNED_USER_SUBTITLE
} from './BannedUserContent.constants';

// Assets //
import ErrorIcon from '@mui/icons-material/ErrorOutlineTwoTone';

export const BannedUserContent = () => {
  return (
    <>
      <Head>
        <title>{BANNED_USER_HEADER_TITLE}</title>
      </Head>
      <VerificationComponent
        withHeader
        withButton
        buttonText={BANNED_USER_CONTACT_TEXT}
        buttonType="error"
        buttonLink={BANNED_USER_CONTACT_INFO}
        icon={<ErrorIcon />}
        verificationtype="error"
        title={BANNED_USER_TITLE}
        bodyText={BANNED_USER_SUBTITLE}
      />
    </>
  );
};
