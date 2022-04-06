/* Utility */
import MoreVertTwoToneIcon from '@mui/icons-material/Download';
import Gauge from '@/components/ThemeComponents/Gauge';

/* Constants */
import { data, generic, visitors } from './UserReports.constants';

/* Styles  */
import {
  CardContent,
  Box,
  CardHeader,
  Card,
  Stack,
  Typography,
  Divider,
  IconButton,
  useTheme,
  Tooltip
} from '@mui/material';
import { UserReportsChartWrpper } from './UserReportsChart.styles';

export const UserReports = () => {
  const theme = useTheme();

  return (
    <Card sx={{ mt: 8 }}>
      <CardHeader
        sx={{ p: 3 }}
        titleTypographyProps={{
          component: 'h5',
          variant: 'h6',
          fontWeight: 'bold',
          sx: {
            textTransform: 'uppercase',
            textAlign: 'center'
          }
        }}
        action={
          <Tooltip title="Download .csv" arrow>
            <IconButton size="small" color="secondary">
              <MoreVertTwoToneIcon />
            </IconButton>
          </Tooltip>
        }
        title={'Users Report'}
      />
      <CardContent
        sx={{
          pt: 0
        }}
      >
        <Box
          sx={{
            height: 415
          }}
        >
          <UserReportsChartWrpper
            data={visitors}
            labels={generic.month.labels}
          />
        </Box>
        <Stack
          sx={{
            mt: 4
          }}
          direction="row"
          divider={<Divider orientation="vertical" flexItem />}
          justifyContent="space-evenly"
          alignItems="center"
          spacing={0}
        >
          <Box>
            <Typography
              component="h6"
              variant="caption"
              fontWeight="bold"
              textAlign="center"
              sx={{
                pb: 2,
                color: `${theme.colors.info.main}`
              }}
            >
              {'All Users'}
            </Typography>
            <Gauge
              circleRatio={1}
              value={data.allUsers}
              strokeWidth={8}
              text={`${data.allUsers}`}
              color="info"
              size="large"
            />
          </Box>
          <Box>
            <Typography
              component="h6"
              variant="caption"
              fontWeight="bold"
              textAlign="center"
              sx={{
                pb: 2,
                color: `${theme.colors.success.main}`
              }}
            >
              {'KYC Approved Users'}
            </Typography>
            <Gauge
              circleRatio={1}
              value={data.kycApprovedUsers}
              strokeWidth={8}
              text={`${data.kycApprovedUsers}`}
              color="success"
              size="large"
            />
          </Box>
        </Stack>
      </CardContent>
    </Card>
  );
};
