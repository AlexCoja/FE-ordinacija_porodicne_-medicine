import React from 'react';
import { Grid } from '@mui/material';

// Components //
import PageTitleWrapper from '@/components/ThemeComponents/PageTitleWrapper';
import { PageHeader } from './PageHeader';
import { PropertiesTable } from './PropertiesTable';

export const PropertiesContent = () => {
  return (
    <>
      <PageTitleWrapper>
        <PageHeader />
      </PageTitleWrapper>

      <Grid item xs={12} sx={{ px: 4, pb: 6 }}>
        <PropertiesTable />
      </Grid>
    </>
  );
};
