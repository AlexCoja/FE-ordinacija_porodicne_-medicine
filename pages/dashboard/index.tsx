import Head from 'next/head';

import ExtendedSidebarLayout from 'src/layouts/ExtendedSidebarLayout';

/* Components  */
import Footer from '@/components/ThemeComponents/Footer';
import { DashbaordContentWrapper } from '@/components/Dashboards/DashboardContentWrapper';
import { ZakazaniTerminiSadrzaj } from '@/components/Dashboards/ZakazaniTerminiSadrzaj';
import { Authenticated } from '@/components/ThemeComponents/Authenticated';
import { Korisnici } from '@/components/Dashboards/KorisniciSadrzaj';
import { Box, Grid, Typography } from '@mui/material';
import PageTitleWrapper from '@/components/ThemeComponents/PageTitleWrapper';
import BrojZakazanihPregleda from '@/components/Dashboards/DashboardCards/broj-zakazanih-pregleda';
import BrojDoktora from '@/components/Dashboards/DashboardCards/broj-doktora';
import BrojSestara from '@/components/Dashboards/DashboardCards/broj-sestra';
import BrojPacijenata from '@/components/Dashboards/DashboardCards/broj-pacijenata';

function DashboardPerRoleView() {
  const getData = localStorage.getItem('korisnikInfo');
  const korisnikInfo = getData ? JSON.parse(getData) : null;

  return (
    <>
      <Head>
        <title> Dashboard | Ordinacija porodicne medicine </title>
      </Head>

      <PageTitleWrapper>
        <Grid container alignItems="center">
          <Grid item>
            <Typography variant="h3" component="h3" gutterBottom>
              {`Dobrodošli, ${korisnikInfo?.ime} `}
            </Typography>
            <Typography variant="subtitle2">
              {korisnikInfo?.ulogaKorisnika.toUpperCase()}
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
              <BrojZakazanihPregleda korisnikInfo={korisnikInfo} />
            </Grid>
            <Grid item xs={12} md={6}>
              <BrojDoktora />
            </Grid>
            <Grid item xs={12} md={6}>
              <BrojSestara />
            </Grid>
            <Grid item xs={12} md={6}>
              <BrojPacijenata />
            </Grid>
          </Grid>
        </Grid>
      </Box>

      <DashbaordContentWrapper>
        {korisnikInfo?.ulogaKorisnika === 'superadmin' ? (
          <>
            <Korisnici korisnikInfo={korisnikInfo} />
            <ZakazaniTerminiSadrzaj korisnikInfo={korisnikInfo} />
          </>
        ) : (
          <ZakazaniTerminiSadrzaj korisnikInfo={korisnikInfo} />
        )}
      </DashbaordContentWrapper>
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
