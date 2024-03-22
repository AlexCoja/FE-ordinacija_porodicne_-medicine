import React from 'react';
import { Grid } from '@mui/material';

/* Components */
import { ZakazaniTerminiTabela } from './ZakazaniTerminiTabela';

export const ZakazaniTerminiSadrzaj = ({ korisnikInfo }: any) => {
  return (
    <>
      <Grid item xs={12} sx={{ px: 4, pb: 6, mt: 10 }}>
        <ZakazaniTerminiTabela korisnikInfo={korisnikInfo} />
      </Grid>
    </>
  );
};
