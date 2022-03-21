import React, { useEffect } from 'react';
import { useKYC } from './hooks';

export const KYCVerfy = () => {
  const [updateKYCStatus] = useKYC();
  
  useEffect(() => {
    updateKYCStatus();
  }, []);

  return <></>;
};
