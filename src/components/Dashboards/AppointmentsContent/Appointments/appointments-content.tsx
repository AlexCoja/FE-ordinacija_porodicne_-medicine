import React from 'react';
import { Grid } from '@mui/material';

/* Components */
import { AppointmentsTable } from './AppointmentsTable';

export const AppointmentsContent = ({ userInfo }: any) => {
  return (
    <>
      <Grid item xs={12} sx={{ px: 4, pb: 6, mt: 10 }}>
        <AppointmentsTable userInfo={userInfo} />
      </Grid>
    </>
  );
};
