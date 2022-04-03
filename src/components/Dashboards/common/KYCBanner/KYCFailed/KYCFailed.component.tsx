import { Typography, Grid, useTheme, Card, Box, alpha } from '@mui/material';
import { NotificationImportantTwoTone } from '@mui/icons-material';
import { KYCButton } from '@/components/Dashboards/common/KYCBanner/KYCButton/index';
import {
  KYC_FAILED_BTN,
  KYC_FAILED_TITLE,
  KYC_FAILED_TEXT
} from './KYCFailed.constants';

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
              fontSize: theme.typography.pxToRem(40)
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
              {KYC_FAILED_TITLE}
            </Typography>
            <Typography
              variant="subtitle1"
              sx={{
                fontSize: theme.typography.pxToRem(13)
              }}
            >
              {KYC_FAILED_TEXT}
            </Typography>

            <KYCButton href="/dashboards/settings/kyc-settings">
              {KYC_FAILED_BTN}
            </KYCButton>
          </Box>
        </Card>
      </Grid>
    </>
  );
};
