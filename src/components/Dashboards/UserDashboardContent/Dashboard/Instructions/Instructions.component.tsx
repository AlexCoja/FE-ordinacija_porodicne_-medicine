import React, { useEffect, useState } from 'react';

/* Hooks */
import { usePropertiesDescription } from './hooks';

/* Constants */
import { INSTRUCTIONS_HEADING } from './Instructions.constants';

/* Styles  */
import { InstructionsStyles } from './Instructions.styles';
import { Card, CardHeader, Divider, Grid } from '@mui/material';

export const Instructions = () => {
  const [getPropertiesDescription, { data: getPropertiesDescriptionData }] =
    usePropertiesDescription();
  const [description, setDescription] = useState('');

  useEffect(() => {
    getPropertiesDescription();
  }, []);

  useEffect(() => {
    if (getPropertiesDescriptionData) {
      setDescription(getPropertiesDescriptionData);
    }
  }, [getPropertiesDescriptionData]);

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
          <InstructionsStyles.Text>{description}</InstructionsStyles.Text>
        </Card>
      </Grid>
    </Grid>
  );
};
