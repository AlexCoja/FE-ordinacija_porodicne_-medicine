import React, { useEffect } from 'react';
import { useRouter } from 'next/router';
import { useKYC } from './hooks';

export const KYCVerfy = () => {
  const { query } = useRouter();
  const [updateKYCStatus] = useKYC();

  useEffect(() => {
    updateKYCStatus(query.id);
  }, []);

  return <></>;
};
