import React from 'react';
import { Grid } from '@mui/material';

/* Components */
import { KorisniciTabela } from './KorisniciTabela';

export const Korisnici = ({ korisnikInfo }: any) => {
  return (
    <>
      <Grid item xs={12} sx={{ px: 4, pb: 6, mt: 10 }}>
        <KorisniciTabela korisnikInfo={korisnikInfo} />
      </Grid>
    </>
  );
};
