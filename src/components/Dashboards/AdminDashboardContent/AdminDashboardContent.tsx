import PageTitleWrapper from '@/components/ThemeComponents/PageTitleWrapper';
import { Grid } from '@mui/material';
import { PageHeader } from '../common/PageHeader/PageHeader';
import { TodaysContriubtionsTable } from './TodaysContributionTable';

export const AdminDashboardContent = () => {
  return (
    <>
      <PageTitleWrapper>
        <PageHeader />
      </PageTitleWrapper>

      <Grid item xs={12} sx={{ px: 4, pb: 6 }}>
        <TodaysContriubtionsTable />
      </Grid>
    </>
  );
};
