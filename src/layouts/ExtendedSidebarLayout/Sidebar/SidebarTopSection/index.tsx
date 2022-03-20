import { useSelector } from '@/store';
import { Avatar, Box, Typography, useTheme } from '@mui/material';

function SidebarTopSection() {
  const theme = useTheme();
  const lastLogin = useSelector((state) => state.userInfo.lastLogin);
  const currentUserEmail = useSelector((state) => state.userInfo.email);

  const user = {
    avatar: '/static/images/avatars/1.jpg',
    name: currentUserEmail,
    jobtitle: lastLogin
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
      <Avatar
        sx={{
          width: 68,
          height: 68,
          mb: 2,
          mx: 'auto'
        }}
        alt={user.name}
        src={user.avatar}
      />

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
        Last Login: <br />
        {user.jobtitle}
      </Typography>
    </Box>
  );
}

export default SidebarTopSection;
