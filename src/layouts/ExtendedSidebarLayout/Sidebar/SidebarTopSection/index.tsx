import { Avatar, Box, Typography, useTheme } from '@mui/material';

//
import jwtDecode from 'jwt-decode';
import { CurrentUser } from '@/services/api/api.types';

function SidebarTopSection() {
  const theme = useTheme();

  const jwtToken = localStorage.getItem('accessToken');
  const currentUser: CurrentUser = jwtDecode(jwtToken);

  const user = {
    // avatar: '/static/images/avatars/1.jpg',
    name: currentUser.email,
    jobtitle: currentUser.role === 'Admin' ? 'Administrator' : 'User'
  };

  return (
    <Box
      sx={{
        textAlign: 'center',
        mx: 2,
        pt: 1,
        position: 'relative'
      }}
    >
      <Typography
        variant="h5"
        sx={{
          color: `${theme.colors.alpha.trueWhite[100]}`
        }}
      >
        {user.name}
      </Typography>
      <Typography
        variant="subtitle1"
        sx={{
          color: `${theme.colors.alpha.trueWhite[70]}`
        }}
      >
        {user.jobtitle}
      </Typography>
    </Box>
  );
}

export default SidebarTopSection;
