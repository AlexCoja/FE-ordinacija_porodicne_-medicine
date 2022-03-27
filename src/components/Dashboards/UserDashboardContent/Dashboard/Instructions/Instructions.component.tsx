import React from 'react';
//Custom styles
import { InstructionsStyles } from './Instructions.styles';
//Constants
import {
  INSTRUCTIONS_HEADING,
  INSTRUCTIONS_TEXT
} from './Instructions.constants';
import { Card, CardHeader, Divider, Grid } from '@mui/material';

export const Instructions = () => {
  return (
    <Grid
      sx={{ px: 4 }}
      container
      direction="row"
      justifyContent="left"
      alignItems="stretch"
      spacing={3}
      pb={4}
    >
      <Grid item lg={12} xs={24}>
        <Card sx={{ mt: 1 }}>
          <CardHeader title={INSTRUCTIONS_HEADING} />
          <Divider />
          <InstructionsStyles.Text>{INSTRUCTIONS_TEXT}</InstructionsStyles.Text>
        </Card>
      </Grid>
    </Grid>
  );
};
