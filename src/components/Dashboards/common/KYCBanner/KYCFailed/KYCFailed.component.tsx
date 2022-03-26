import { Typography, Grid, useTheme, Card, Box, alpha } from '@mui/material';
import { NotificationImportantTwoTone } from '@mui/icons-material';

export const KYCFailed = () => {
  const theme = useTheme();

  return (
    <>
      <Grid item xs={12} mt={3}>
        <Card
          variant="outlined"
          sx={{
            background: alpha(theme.colors.error.main, 0.08),
            display: 'flex',
            alignItems: 'flex-start',
            p: 2
          }}
        >
          <NotificationImportantTwoTone
            sx={{
              mr: 1,
              color: theme.colors.error.main,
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
              KYC Error!
            </Typography>
            <Typography
              variant="subtitle1"
              sx={{
                fontSize: theme.typography.pxToRem(13)
              }}
            >
              Your KYC documents are not valid! Please review and submit again
              under
              <b> Settings</b> and choose <b> KYC Authorization</b> option.
            </Typography>
          </Box>
        </Card>
      </Grid>
    </>
  );
};
