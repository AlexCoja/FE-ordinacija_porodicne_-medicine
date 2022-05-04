type StatisticsForPeriodTypes = {
  date: string;
  dayInWeek: string;
  numberOfCreatedTransactions: number;
};

export type TransactionReportsTypes = {
  contentType: string;
  data: string;
  usdAmountSum: number;
  transactionsCount: number;
  statisticsForPeriod: StatisticsForPeriodTypes[];
};
