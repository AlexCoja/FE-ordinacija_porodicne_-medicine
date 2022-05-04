import { Fragment, useEffect, useState } from 'react';

/* Hooks */
import { useUserReports } from './hook';

/* Types */
import { UserReportsTypes } from './UserReports.types';

/* Utility */
import MoreVertTwoToneIcon from '@mui/icons-material/Download';
import Gauge from '@/components/ThemeComponents/Gauge';
import { DateRange, DateRangePicker, LocalizationProvider } from '@mui/lab';
import AdapterDateFns from '@mui/lab/AdapterDateFns';
import { addWeeks, format, subDays } from 'date-fns';

/* Constants */
import {
  ALL_USERS_LABEL,
  APPLY_BUTTON,
  DOWNLOAD_CSV_BUTTON,
  CHART_WEEK,
  KYC_APPROVED_USERS_LABEL,
  USER_REPORTS_TYPES_EMPTY_STATE,
  USER_REPORT_TITLE
} from './UserReports.constants';

/* Styles  */
import UserReportStyled from './UserReports.styles';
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
  Tooltip,
  TextField
} from '@mui/material';

export const UserReports = () => {
  const theme = useTheme();
  const [getUserReport, { data: userReportData }] = useUserReports();

  const currentDate = new Date();
  const subCurrentDate = subDays(currentDate, 7);

  const [dateRangeValue, setDateRangeValue] = useState<DateRange<Date>>([
    subCurrentDate,
    currentDate
  ]);
  const [usersData, setUsersData] = useState<UserReportsTypes>(
    USER_REPORTS_TYPES_EMPTY_STATE
  );
  const [userStatistics, setUserStatistics] = useState([]);

  const getWeeksAfter = (date: Date | null, amount: number) => {
    return date ? addWeeks(date, amount) : undefined;
  };

  const onApplyClickHandler = () => {
    const formatedStartDate = format(dateRangeValue[0], 'yyyy-MM-dd');
    const formatedEndDate = format(dateRangeValue[1], 'yyyy-MM-dd');

    getUserReport(formatedStartDate, formatedEndDate);
  };

  const onDownloadClickHanlder = () => {
    //.js hack for instant .csv download from base64
    const linkSource = `data:text/${usersData.contentType};base64,${usersData.data}`;
    const downloadLink = document.createElement('a');
    downloadLink.href = linkSource;
    downloadLink.download = 'users_report';
    downloadLink.click();
  };

  useEffect(() => {
    const formatedStartDate = format(subCurrentDate, 'yyyy-MM-dd');
    const formatedEndDate = format(currentDate, 'yyyy-MM-dd');

    getUserReport(formatedStartDate, formatedEndDate);
  }, []);

  useEffect(() => {
    if (userReportData) {
      setUsersData(userReportData);
    }
  }, [userReportData]);

  useEffect(() => {
    if (usersData) {
      const data = [0, 0, 0, 0, 0, 0];

      usersData.statisticsForPeriod.map((item) => {
        if (item.dayInWeek === 'Monday') {
          data.splice(0, 0, item.numberOfCreatedUsers);
        }
        if (item.dayInWeek === 'Tuesday') {
          data.splice(1, 0, item.numberOfCreatedUsers);
        }
        if (item.dayInWeek === 'Wednesday') {
          data.splice(2, 0, item.numberOfCreatedUsers);
        }
        if (item.dayInWeek === 'Thursday') {
          data.splice(3, 0, item.numberOfCreatedUsers);
        }
        if (item.dayInWeek === 'Friday') {
          data.splice(4, 0, item.numberOfCreatedUsers);
        }
        if (item.dayInWeek === 'Saturday') {
          data.splice(5, 0, item.numberOfCreatedUsers);
        }
        if (item.dayInWeek === 'Sunday') {
          data.splice(6, 0, item.numberOfCreatedUsers);
        }
      });

      setUserStatistics(data);
    }
  }, [usersData]);

  return (
    <Card sx={{ mt: 3 }}>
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
          <Tooltip title={DOWNLOAD_CSV_BUTTON} arrow>
            <IconButton
              size="small"
              color="secondary"
              onClick={onDownloadClickHanlder}
            >
              <MoreVertTwoToneIcon />
            </IconButton>
          </Tooltip>
        }
        title={USER_REPORT_TITLE}
      />

      {/* Date range picker */}
      <UserReportStyled.DateWrapper>
        <LocalizationProvider dateAdapter={AdapterDateFns}>
          <DateRangePicker
            calendars={1}
            value={dateRangeValue}
            maxDate={getWeeksAfter(dateRangeValue[0], 1)}
            onChange={(newValue) => {
              setDateRangeValue(newValue);
            }}
            renderInput={(startProps, endProps) => (
              <Fragment>
                <TextField {...startProps} />
                <Box sx={{ mx: 2 }}> to </Box>
                <TextField {...endProps} />
              </Fragment>
            )}
          />
        </LocalizationProvider>
        <UserReportStyled.ApplyDateButton
          variant="outlined"
          onClick={onApplyClickHandler}
        >
          {APPLY_BUTTON}
        </UserReportStyled.ApplyDateButton>
      </UserReportStyled.DateWrapper>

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
          <UserReportStyled.ChartWrpper
            data={userStatistics}
            labels={CHART_WEEK.days.labels}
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
              {ALL_USERS_LABEL}
            </Typography>
            <Gauge
              circleRatio={1}
              value={usersData.usersCount}
              strokeWidth={8}
              text={`${usersData.usersCount}`}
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
              {KYC_APPROVED_USERS_LABEL}
            </Typography>
            <Gauge
              circleRatio={1}
              value={usersData.kycConfirmedUserCount}
              strokeWidth={8}
              text={`${usersData.kycConfirmedUserCount}`}
              color="success"
              size="large"
            />
          </Box>
        </Stack>
      </CardContent>
    </Card>
  );
};
