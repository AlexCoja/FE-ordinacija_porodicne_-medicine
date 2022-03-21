import { Typography, Grid, useTheme, Card, Box, alpha } from '@mui/material';
import { NotificationImportantTwoTone } from '@mui/icons-material';

export const KYCInfo = () => {
  const theme = useTheme();

  return (
    <>
      <Grid item xs={12}>
        <Card
          variant="outlined"
          sx={{
            background: alpha(theme.colors.info.main, 0.08),
            display: 'flex',
            alignItems: 'flex-start',
            p: 2
          }}
        >
          <NotificationImportantTwoTone
            sx={{
              mr: 1,
              color: theme.colors.info.main,
              fontSize: theme.typography.pxToRem(22)
            }}
          />
          <Box>
            <Typography
              variant="h4"
              sx={{
                pt: 0.2
              }}
              gutterBottom
            >
              KYC Info!
            </Typography>
            <Typography
              variant="subtitle1"
              sx={{
                fontSize: theme.typography.pxToRem(13)
              }}
            >
              You successfully process KYC. At this moment you are still unable
              to see transactions or to contribute. <br></br>
              Once KYC is approved all system options will be available to you.
            </Typography>
          </Box>
        </Card>
      </Grid>
    </>
  );
};
