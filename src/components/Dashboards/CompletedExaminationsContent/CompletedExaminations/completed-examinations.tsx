import React from 'react';
import { Grid } from '@mui/material';

/* Components */
import PageTitleWrapper from '@/components/ThemeComponents/PageTitleWrapper';
import { PageHeader } from './PageHeader';
import { CompletedExaminationsTable } from './CompletedExaminationsTable';

export const CompletedExaminationsContent = () => {
  return (
    <>
      <PageTitleWrapper>
        <PageHeader />
      </PageTitleWrapper>

      <Grid item xs={12} sx={{ px: 4, pb: 6 }}>
        <CompletedExaminationsTable />
      </Grid>
    </>
  );
};
