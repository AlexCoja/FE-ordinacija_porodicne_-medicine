import React from 'react';
import RecentOrder from './UserTransactionsTable/RecentOrders';
import PageHeader from './PageHeader/PageHeader';
import PageTitleWrapper from '@/components/ThemeComponents/PageTitleWrapper';
import { Grid } from '@mui/material';

const UserTransactionsContent = () => {
  return (
    <>
      <PageTitleWrapper>
        <PageHeader />
      </PageTitleWrapper>

      <Grid
        item
        xs={12}
        sx={{ px: 4 }}
        direction="row"
        justifyContent="center"
        alignItems="stretch"
        spacing={3}
      >
        <RecentOrder />
      </Grid>
    </>
  );
};

export default UserTransactionsContent;
