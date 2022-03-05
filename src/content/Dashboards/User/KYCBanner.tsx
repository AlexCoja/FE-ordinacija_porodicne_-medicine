import { Typography, Grid } from '@mui/material';

function PageHeader() {
  return (
    <Grid container alignItems="center">
      <Grid item>
        <Typography variant="h3" component="h3" gutterBottom>
          {'Banner Test'}!
        </Typography>
        <Typography variant="subtitle2">
          {'KYC manditory banner text!'}
        </Typography>
      </Grid>
    </Grid>
  );
}

export default PageHeader;
