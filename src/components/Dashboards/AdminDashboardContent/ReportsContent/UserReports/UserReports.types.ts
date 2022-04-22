type StatisticsForPeriodTypes = {
  date: string;
  dayInWeek: string;
  numberOfCreatedUsers: number;
};

export type UserReportsTypes = {
  contentType: string;
  data: string;
  usersCount: number;
  kycConfirmedUserCount: number;
  statisticsForPeriod: StatisticsForPeriodTypes[];
};
