import { Typography, Grid, useTheme, Card, Box, alpha } from '@mui/material';
import { NotificationImportantTwoTone } from '@mui/icons-material';
import { KYC_INFO_TEXT, KYC_INFO_TITLE } from './KYCInfo.constants';

export const KYCInfo = () => {
  const theme = useTheme();

  return (
    <>
      <Grid item xs={12} mt={3}>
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
              {KYC_INFO_TITLE}
            </Typography>
            <Typography
              variant="subtitle1"
              sx={{
                fontSize: theme.typography.pxToRem(13)
              }}
            >
              {KYC_INFO_TEXT}
            </Typography>
          </Box>
        </Card>
      </Grid>
    </>
  );
};
