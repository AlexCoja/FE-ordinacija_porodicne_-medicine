import { UserReportsTypes } from './UserReports.types';

export const DOWNLOAD_CSV_BUTTON = 'Download .csv';
export const USER_REPORT_TITLE = 'Users Report';
export const APPLY_BUTTON = 'Apply Change';
export const ALL_USERS_LABEL = 'All Users';
export const KYC_APPROVED_USERS_LABEL = 'KYC Approved Users';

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

export const USER_REPORTS_TYPES_EMPTY_STATE: UserReportsTypes = {
  contentType: '',
  data: '',
  usersCount: 0,
  kycConfirmedUserCount: 0,
  statisticsForPeriod: [{ date: '', dayInWeek: '', numberOfCreatedUsers: 0 }]
};
