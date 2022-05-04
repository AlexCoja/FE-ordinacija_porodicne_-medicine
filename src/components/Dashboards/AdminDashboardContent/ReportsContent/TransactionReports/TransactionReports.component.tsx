import { Fragment, useEffect, useState } from 'react';

/* Hooks */
import { useTransactionsReport } from './hook';

/* Types */
import { TransactionReportsTypes } from './TransactionReport.types';

/* Utility */
import MoreVertTwoToneIcon from '@mui/icons-material/Download';
import Gauge from '@/components/ThemeComponents/Gauge';
import { DateRange, DateRangePicker, LocalizationProvider } from '@mui/lab';
import AdapterDateFns from '@mui/lab/AdapterDateFns';
import { addWeeks, format, subDays } from 'date-fns';

/* Constants */
import {
  ALL_TRANSACTIONS_LABEL,
  APPLY_BUTTON,
  DOWNLOAD_CSV_BUTTON,
  CHART_WEEK,
  CANCELLED_TRANSACTIONS_LEBEL,
  TRANSACTION_REPORTS_TYPES_EMPTY_STATE,
  TRANSACTIONS_REPORT_TITLE
} from './TransactionReports.constants';

/* Styles  */
import TransactionReportStyled from './TransactionReportsChart.styles';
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

export const TransactionReports = () => {
  const theme = useTheme();
  const [getTransactionReport, { data: transactionsReportData }] =
    useTransactionsReport();

  const currentDate = new Date();
  const subCurrentDate = subDays(currentDate, 7);

  const [dateRangeValue, setDateRangeValue] = useState<DateRange<Date>>([
    subCurrentDate,
    currentDate
  ]);
  const [transactionsData, setTransactionsData] =
    useState<TransactionReportsTypes>(TRANSACTION_REPORTS_TYPES_EMPTY_STATE);
  const [transactionStatistics, setTransactionStatistics] = useState([]);

  const getWeeksAfter = (date: Date | null, amount: number) => {
    return date ? addWeeks(date, amount) : undefined;
  };

  const onApplyClickHandler = () => {
    const formatedStartDate = format(dateRangeValue[0], 'yyyy-MM-dd');
    const formatedEndDate = format(dateRangeValue[1], 'yyyy-MM-dd');

    getTransactionReport(formatedStartDate, formatedEndDate);
  };

  const onDownloadClickHanlder = () => {
    //.js hack for instant .csv download from base64
    const linkSource = `data:text/${transactionsData.contentType};base64,${transactionsData.data}`;
    const downloadLink = document.createElement('a');
    downloadLink.href = linkSource;
    downloadLink.download = 'transactions_report';
    downloadLink.click();
  };

  useEffect(() => {
    const formatedStartDate = format(subCurrentDate, 'yyyy-MM-dd');
    const formatedEndDate = format(currentDate, 'yyyy-MM-dd');

    getTransactionReport(formatedStartDate, formatedEndDate);
  }, []);

  useEffect(() => {
    if (transactionsReportData) {
      setTransactionsData(transactionsReportData);
    }
  }, [transactionsReportData]);

  useEffect(() => {
    if (transactionsData) {
      const data = [0, 0, 0, 0, 0, 0];

      transactionsData.statisticsForPeriod.map((item) => {
        if (item.dayInWeek === 'Monday') {
          data.splice(0, 0, item.numberOfCreatedTransactions);
        }
        if (item.dayInWeek === 'Tuesday') {
          data.splice(1, 0, item.numberOfCreatedTransactions);
        }
        if (item.dayInWeek === 'Wednesday') {
          data.splice(2, 0, item.numberOfCreatedTransactions);
        }
        if (item.dayInWeek === 'Thursday') {
          data.splice(3, 0, item.numberOfCreatedTransactions);
        }
        if (item.dayInWeek === 'Friday') {
          data.splice(4, 0, item.numberOfCreatedTransactions);
        }
        if (item.dayInWeek === 'Saturday') {
          data.splice(5, 0, item.numberOfCreatedTransactions);
        }
        if (item.dayInWeek === 'Sunday') {
          data.splice(6, 0, item.numberOfCreatedTransactions);
        }
      });

      setTransactionStatistics(data);
    }
  }, [transactionsData]);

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
        title={TRANSACTIONS_REPORT_TITLE}
      />

      {/* Date range picker */}
      <TransactionReportStyled.DateWrapper>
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
        <TransactionReportStyled.ApplyDateButton
          variant="outlined"
          onClick={onApplyClickHandler}
        >
          {APPLY_BUTTON}
        </TransactionReportStyled.ApplyDateButton>
      </TransactionReportStyled.DateWrapper>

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
          <TransactionReportStyled.ChartWrpper
            data={transactionStatistics}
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
              {ALL_TRANSACTIONS_LABEL}
            </Typography>
            <Gauge
              circleRatio={1}
              value={transactionsData.transactionsCount}
              strokeWidth={8}
              text={`${transactionsData.transactionsCount}`}
              color="info"
              size="medium"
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
                color: `${theme.colors.primary.main}`
              }}
            >
              {CANCELLED_TRANSACTIONS_LEBEL}
            </Typography>
            <Gauge
              circleRatio={1}
              value={transactionsData.usdAmountSum}
              strokeWidth={8}
              text={`${transactionsData.usdAmountSum.toFixed()}`}
              color="primary"
              size="medium"
            />
          </Box>
        </Stack>
      </CardContent>
    </Card>
  );
};
