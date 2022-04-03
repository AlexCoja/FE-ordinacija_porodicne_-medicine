import { Avatar, styled } from '@mui/material';

const AvatarWrapperWarning = styled(Avatar)(
  ({ theme }) => `
          background-color: ${theme.colors.warning.lighter};
          color:  ${theme.colors.warning.main};
          width: 80px;
          height: 80px;
          margin-bottom: 50px
    `
);

const ReportStyles = {
  AvatarWrapperWarning
};

export default ReportStyles;
