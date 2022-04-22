import { TransactionReportsTypes } from './TransactionReport.types';

export const DOWNLOAD_CSV_BUTTON = 'Download .csv';
export const TRANSACTIONS_REPORT_TITLE = 'Transactions Report';
export const APPLY_BUTTON = 'Apply Change';
export const ALL_TRANSACTIONS_LABEL = 'weekly transactions no.';
export const CANCELLED_TRANSACTIONS_LEBEL = 'weekly USD amount sum';

export const CHART_WEEK = {
  days: {
    labels: [
      'Monday',
      'Tuesday',
      'Wednesday',
      'Thursday',
      'Friday',
      'Saturday',
      'Sunday'
    ]
  }
};

export const TRANSACTION_REPORTS_TYPES_EMPTY_STATE: TransactionReportsTypes = {
  contentType: '',
  data: '',
  usdAmountSum: 0,
  transactionsCount: 0,
  statisticsForPeriod: [
    { date: '', dayInWeek: '', numberOfCreatedTransactions: 0 }
  ]
};
