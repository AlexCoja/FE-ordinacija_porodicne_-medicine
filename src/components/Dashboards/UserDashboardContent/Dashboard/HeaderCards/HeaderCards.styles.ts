import { Avatar, styled } from '@mui/material';

const AvatarSuccess = styled(Avatar)(
  ({ theme }) => `
            background-color: ${theme.colors.success.main};
            color: ${theme.palette.getContrastText(theme.colors.error.main)};
            width: ${theme.spacing(9)};
            height: ${theme.spacing(9)};
            box-shadow: ${theme.colors.shadows.success};
            top: -${theme.spacing(4.5)};
            position: absolute;
            left: 50%;
            margin-left: -${theme.spacing(4.5)};
      `
);
const HeaderCardStyles = {
  AvatarSuccess
};

export default HeaderCardStyles;
