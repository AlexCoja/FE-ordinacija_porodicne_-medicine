import React from 'react';
import { Grid } from '@mui/material';

// Components //
import PageTitleWrapper from '@/components/ThemeComponents/PageTitleWrapper';
import { PageHeader } from './PageHeader';
import { AllTransactionsTable } from './AllTransactionsTable/AllTransactionsTable.component';

function AllTransactionsComponent() {
  return (
    <>
      <PageTitleWrapper>
        <PageHeader />
      </PageTitleWrapper>

      <Grid item xs={12} sx={{ px: 4, pb: 4 }}>
        <AllTransactionsTable />
      </Grid>
    </>
  );
}

export default AllTransactionsComponent;
