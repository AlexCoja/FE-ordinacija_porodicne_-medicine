import { KYCInfo } from './KYCInfo';
import { KYCWarning } from './KYCWarning';
import { KYCFailed } from './KYCFailed';
import { useSelector } from '@/store';

export const KYCBanner = () => {
  const currentKYCStatus = useSelector((store) => store.kycVerified.kycStatus);

  return (
    <>
      {currentKYCStatus === 'Created' ||
      currentKYCStatus === 'EmailConfirmed' ? (
        <KYCWarning />
      ) : currentKYCStatus === 'KycPending' ? (
        <KYCInfo />
      ) : currentKYCStatus === 'KycConfirmed' ? null : (
        <KYCFailed />
      )}
    </>
  );
};
