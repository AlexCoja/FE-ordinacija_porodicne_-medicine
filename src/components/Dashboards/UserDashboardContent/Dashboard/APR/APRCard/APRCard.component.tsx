import moment from 'moment';
import AccountBalanceWalletTwoTone from '@mui/icons-material/AccountBalanceWalletTwoTone';

/* Types */
import { APRTypes } from '../APR.types';

/* Styles */
import {
  Typography,
  Box,
  Card,
  CardContent,
  Avatar,
  styled
} from '@mui/material';
import { APRCardStyles } from './APRCard.styles';
import { ArrowUpwardTwoTone } from '@mui/icons-material';

export const APRCard = ({ amount, dateCreated, id, percent }: APRTypes) => {
  const AvatarWrapper = styled(Avatar)(
    ({ theme }) => `
          background: ${theme.colors.gradients.blue1};
          color:  ${theme.palette.primary.contrastText};
    `
  );

  const ArrowUpwardWrapper = styled(ArrowUpwardTwoTone)(
    ({ theme }) => `
          color:  ${theme.palette.success.main};
    `
  );

  return (
    <Card key={id}>
      <CardContent>
        <Box display="flex" alignItems="center">
          <AvatarWrapper>
            <AccountBalanceWalletTwoTone />
          </AvatarWrapper>
          <Typography
            sx={{
              ml: 1
            }}
            variant="body1"
            color="text.secondary"
            component="div"
          >
            {'Date of contribution: ' +
              moment(dateCreated).format('YYYY, MMMM, DD')}
          </Typography>
        </Box>
        <Box
          display="flex"
          alignItems="center"
          sx={{
            ml: -1.5,
            py: 3,
            justifyContent: 'center'
          }}
        >
          <Typography variant="h2" color="text.primary">
            {amount} USD
          </Typography>
        </Box>
        <Typography
          align="center"
          variant="body2"
          color="text.secondary"
          component="div"
        >
          <APRCardStyles.ArrowWrapper>
            <ArrowUpwardWrapper />
            <APRCardStyles.APRPercent>{percent}% APR</APRCardStyles.APRPercent>
          </APRCardStyles.ArrowWrapper>
        </Typography>
      </CardContent>
    </Card>
  );
};
