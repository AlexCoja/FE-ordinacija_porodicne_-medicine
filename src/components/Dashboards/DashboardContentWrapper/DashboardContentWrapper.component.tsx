import { FC } from 'react';
import { Box } from '@mui/system';
import { useMediaQuery } from 'react-responsive';

export const DashboardContentWrapper: FC = ({ children }) => {
  const isLargeScreen = useMediaQuery({ query: '(min-width: 900px)' });

  return <Box pb={isLargeScreen ? 10 : 15}>{children} </Box>;
};
