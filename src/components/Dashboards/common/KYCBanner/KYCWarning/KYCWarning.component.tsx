import { Typography, Grid, useTheme, Card, Box, alpha } from '@mui/material';
import { NotificationImportantTwoTone } from '@mui/icons-material';
import { KYCButton } from '@/components/Dashboards/common/KYCBanner/KYCButton/index';
import {
  KYC_WARNING_BTN,
  KYC_WARNING_HEADING,
  KYC_WARNING_TEXT
} from './KYCWarning.constants';

export const KYCWarning = () => {
  const theme = useTheme();

  return (
    <>
      <Grid item xs={12} mt={3}>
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
              {KYC_WARNING_HEADING}
            </Typography>
            <Typography
              variant="subtitle1"
              sx={{
                fontSize: theme.typography.pxToRem(13)
              }}
            >
              {KYC_WARNING_TEXT}
            </Typography>

            <KYCButton href="/dashboards/settings/kyc-settings">{KYC_WARNING_BTN}</KYCButton>
          </Box>
        </Card>
      </Grid>
    </>
  );
};
