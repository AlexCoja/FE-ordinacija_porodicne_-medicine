import { Typography, Grid } from '@mui/material';

// Consants //
import {
  PAGE_HEADER_SUBTITLE,
  PAGE_HEADER_TITLE
} from './PageHeader.constants';

export const PageHeader = () => {
  return (
    <Grid container alignItems="center">
      <Grid item>
        <Typography variant="h3" component="h3" gutterBottom>
          {PAGE_HEADER_TITLE}
        </Typography>
        <Typography variant="subtitle2">{PAGE_HEADER_SUBTITLE}</Typography>
      </Grid>
    </Grid>
  );
};
