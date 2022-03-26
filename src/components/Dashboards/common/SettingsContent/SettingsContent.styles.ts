import { Avatar, styled } from '@mui/material';

const AvatarWrapperError = styled(Avatar)(
  ({ theme }) => `
        background-color: ${theme.colors.error.lighter};
        color:  ${theme.colors.error.main};
  `
);

const AvatarWrapperSuccess = styled(Avatar)(
  ({ theme }) => `
        background-color: ${theme.colors.success.lighter};
        color:  ${theme.colors.success.main};
  `
);

const AvatarWrapperPending = styled(Avatar)(
  ({ theme }) => `
        background-color: ${theme.colors.info.lighter};
        color:  ${theme.colors.info.main};
  `
);

const SettingsContentStyles = {
  AvatarWrapperError,
  AvatarWrapperSuccess,
  AvatarWrapperPending
};

export default SettingsContentStyles;
