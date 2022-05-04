import { Button, styled } from '@mui/material';
import { TranscationReportChart } from './TransactionReportsChart/TransactionReportsChart.component';

const ChartWrpper = styled(TranscationReportChart)(
  () => `
              height: 415px;
      `
);

const DateWrapper = styled('div')`
  display: flex;
  flex-direction: row;
  justify-content: center;
  align-items: center;
  margin-bottom: 50px;
  margin-top: 10px;
  padding: 0 20px 0 20px;
`;

const ApplyDateButton = styled(Button)`
  border-radius: 0px;
  margin-left: 20px;
  height: 52px;
`;

const TransactionReportStyled = { ChartWrpper, DateWrapper, ApplyDateButton };

export default TransactionReportStyled;
