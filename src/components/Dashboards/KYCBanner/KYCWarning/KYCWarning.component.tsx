import { Typography, Grid, useTheme, Card, Box, alpha } from '@mui/material';
import { NotificationImportantTwoTone } from '@mui/icons-material';

export const KYCWarning = () => {
  const theme = useTheme();

  return (
    <>
      <Grid item xs={12}>
        <Card
          variant="outlined"
          sx={{
            background: alpha(theme.colors.warning.main, 0.08),
            display: 'flex',
            alignItems: 'flex-start',
            p: 2
          }}
        >
          <NotificationImportantTwoTone
            sx={{
              mr: 1,
              color: theme.colors.warning.main,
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
              KYC Warning!
            </Typography>
            <Typography
              variant="subtitle1"
              sx={{
                fontSize: theme.typography.pxToRem(13)
              }}
            >
              To have all access across out system, please complete{' '}
              <b> KYC Form</b> as soon as possible. Go under <b>Settings</b> and
              choose <b>KYC Authorization</b> option.
            </Typography>
          </Box>
        </Card>
      </Grid>
    </>
  );
};
