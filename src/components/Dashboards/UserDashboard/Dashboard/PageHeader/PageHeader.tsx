import { useSelector } from '@/store';
import { Typography, Grid } from '@mui/material';
import { DASHBOARD_PAGE_HEADER_TITLE } from './PageHeader.constants';

function PageHeader() {
  const userName = useSelector((store) => store.userInfo.email);

  return (
    <Grid container alignItems="center">
      <Grid item>
        <Typography variant="h3" component="h3" gutterBottom>
          {DASHBOARD_PAGE_HEADER_TITLE}
        </Typography>
        <Typography variant="subtitle2">{userName}</Typography>
      </Grid>
    </Grid>
  );
}

export default PageHeader;
