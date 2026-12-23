import Head from 'next/head';

import ExtendedSidebarLayout from 'src/layouts/ExtendedSidebarLayout';

/* Components  */
import Footer from '@/components/ThemeComponents/Footer';
import { DashboardContentWrapper } from '@/components/Dashboards/DashboardContentWrapper';
import { AppointmentsContent } from '@/components/Dashboards/AppointmentsContent';
import { Authenticated } from '@/components/ThemeComponents/Authenticated';
import { Users } from '@/components/Dashboards/UsersContent';
import { Box, Grid, Typography } from '@mui/material';
import PageTitleWrapper from '@/components/ThemeComponents/PageTitleWrapper';
import AppointmentCount from '@/components/Dashboards/DashboardCards/appointment-count';
import DoctorCount from '@/components/Dashboards/DashboardCards/doctor-count';
import NurseCount from '@/components/Dashboards/DashboardCards/nurse-count';
import PatientCount from '@/components/Dashboards/DashboardCards/patient-count';
import { ROLES, getRoleLabel } from '@/constants/roles';

function DashboardPerRoleView() {
  const getData = localStorage.getItem('userInfo');
  const userInfo = getData ? JSON.parse(getData) : null;

  return (
    <>
      <Head>
        <title> Dashboard | Family Medicine Practice </title>
      </Head>

      <PageTitleWrapper>
        <Grid container alignItems="center">
          <Grid item>
            <Typography variant="h3" component="h3" gutterBottom>
              {`Welcome, ${userInfo?.firstName} `}
            </Typography>
            <Typography variant="subtitle2">
              {getRoleLabel(userInfo?.userRole).toUpperCase()}
            </Typography>
          </Grid>
        </Grid>
      </PageTitleWrapper>

      <Box
        sx={{
          margin: '2.2rem'
        }}
      >
        <Grid item xs={12}>
          <Grid container spacing={4}>
            <Grid item xs={12} md={6}>
              <AppointmentCount userInfo={userInfo} />
            </Grid>
            <Grid item xs={12} md={6}>
              <DoctorCount />
            </Grid>
            <Grid item xs={12} md={6}>
              <NurseCount />
            </Grid>
            <Grid item xs={12} md={6}>
              <PatientCount />
            </Grid>
          </Grid>
        </Grid>
      </Box>

      <DashboardContentWrapper>
        {userInfo?.userRole === ROLES.SUPERADMIN ? (
          <>
            <Users userInfo={userInfo} />
            <AppointmentsContent userInfo={userInfo} />
          </>
        ) : (
          <AppointmentsContent userInfo={userInfo} />
        )}
      </DashboardContentWrapper>
      <Footer />
    </>
  );
}

DashboardPerRoleView.getLayout = (page) => (
  <Authenticated>
    <ExtendedSidebarLayout>{page}</ExtendedSidebarLayout>
  </Authenticated>
);

export default DashboardPerRoleView;
