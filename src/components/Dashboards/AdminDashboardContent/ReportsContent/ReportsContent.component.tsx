import { DashbaordContentWrapper } from '../../common/DashboardContentWrapper';
import Footer from '@/components/ThemeComponents/Footer';
import { Box, Typography } from '@mui/material';
import WarningIcon from '@mui/icons-material/WarningAmberTwoTone';
import ReportStyles from './ReportsContent.styles';

export const ReportsContent = () => {
  return (
    <>
      <DashbaordContentWrapper>
        <Box
          alignItems="center"
          justifyContent="center"
          display="flex"
          flexDirection="column"
          sx={{ mt: 30 }}
        >
          <ReportStyles.AvatarWrapperWarning>
            <WarningIcon />
          </ReportStyles.AvatarWrapperWarning>
          <Typography variant="h1" fontWeight="bold">
            {' UNDER DEVELOPMENT'}
          </Typography>
        </Box>
      </DashbaordContentWrapper>
      <Footer />
    </>
  );
};
