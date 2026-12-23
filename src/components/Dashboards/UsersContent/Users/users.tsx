import React from 'react';
import { Grid } from '@mui/material';

/* Components */
import { UsersTable } from './UsersTable';

export const Users = ({ userInfo }: any) => {
  return (
    <>
      <Grid item xs={12} sx={{ px: 4, pb: 6, mt: 10 }}>
        <UsersTable userInfo={userInfo} />
      </Grid>
    </>
  );
};
