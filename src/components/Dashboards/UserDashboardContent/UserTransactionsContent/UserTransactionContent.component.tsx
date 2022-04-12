import React from 'react';
import { Grid, Box } from '@mui/material';

// Components //
import PageTitleWrapper from '@/components/ThemeComponents/PageTitleWrapper';
import { PageHeader } from './PageHeader';
import { UserTransactionsTable } from './UserTransactionsTable';
import { KYCBanner } from '../../common/KYCBanner';

// Slices //
import { useSelector } from '@/store';

export const UserTransactionsContent = () => {
  const currentKYCStatus = useSelector((store) => store.kycVerified.kycStatus);

  return (
    <>
      <PageTitleWrapper>
        <PageHeader />
        <Box sx={{ mt: 0 }}>
          <KYCBanner />
        </Box>
      </PageTitleWrapper>

      <Grid item xs={12} sx={{ px: 4 }}>
        {currentKYCStatus === 'KycConfirmed' ? <UserTransactionsTable /> : null}
      </Grid>
    </>
  );
};
