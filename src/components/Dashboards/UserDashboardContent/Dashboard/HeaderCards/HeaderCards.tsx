import React, { useEffect, useState } from 'react';

import CountUp from 'react-countup';

/* Hooks */
import { useUserTransactions } from '../../UserTransactionsContent/UserTransactionsTable/hooks';

/* Constants */
import {
  CARD_DXTA_HELD_HELP_TEXT,
  DXTA_HELD_TEXT
} from './HeaderCards.constants';
import { TransactionDataTypes } from '../../UserTransactionsContent/UserTransactionsTable/UserTransactionsTable.types';

/* Assets */
import AssessmentTwoToneIcon from '@mui/icons-material/AssessmentTwoTone';

/* Styles */
import {
  Box,
  Card,
  Typography,
  Grid,
  Button,
  Divider,
  useTheme
} from '@mui/material';
import HeaderCardStyles from './HeaderCards.styles';

export const HeaderCards = () => {
  const theme = useTheme();
  const [getUserTransactions, { data: userTransactionsList }] =
    useUserTransactions();

  const [userTransactions, setUserTransactions] = useState<
    TransactionDataTypes[]
  >([]);
  const [userDxtaAmountSum, setUserDxtaAmountSum] = useState(0);

  useEffect(() => {
    getUserTransactions();
  }, []);

  useEffect(() => {
    if (userTransactionsList) {
      setUserTransactions(userTransactionsList);
    }
  }, [userTransactionsList]);

  useEffect(() => {
    if (userTransactions) {
      const userDxtaAmounts = [];

      userTransactions.map((item) => {
        return userDxtaAmounts.push(item.dxtaAmount);
      });

      setUserDxtaAmountSum(userDxtaAmounts.reduce((a, b) => a + b, 0));
    }
  }, [userTransactions]);

  return (
    <Grid
      sx={{
        display: 'flex',
        flexDirection: 'row',
        justifyContent: 'center',
        alignItems: 'center'
      }}
      mb={7}
    >
      <Grid item xs={10} lg={6} md={6}>
        <Card
          sx={{
            overflow: 'visible',
            position: 'relative',
            pt: 4.5,
            pb: 2,
            mt: -2
          }}
        >
          <HeaderCardStyles.AvatarSuccess variant="rounded">
            <AssessmentTwoToneIcon fontSize="large" />
          </HeaderCardStyles.AvatarSuccess>
          <Box px={3.5} pt={3.5}>
            <Typography
              textAlign="center"
              variant="h1"
              sx={{
                mb: 1,
                fontSize: `${theme.typography.pxToRem(40)}`
              }}
            >
              <CountUp
                start={0}
                end={userDxtaAmountSum}
                duration={2}
                separator=","
                delay={0.5}
                decimals={3}
                decimal="."
                prefix=""
                suffix=""
              />
            </Typography>
            <Typography
              textAlign="center"
              variant="subtitle2"
              sx={{
                mb: 3,
                fontSize: `${theme.typography.pxToRem(16)}`
              }}
            >
              {DXTA_HELD_TEXT}
            </Typography>
            <Divider
              sx={{
                mb: 2
              }}
            />
            <Box
              sx={{
                textAlign: 'center'
              }}
            >
              <Button
                sx={{
                  fontSize: `${theme.typography.pxToRem(12)}`,
                  pointerEvents: 'none'
                }}
                variant="text"
                color="success"
              >
                {CARD_DXTA_HELD_HELP_TEXT}
              </Button>
            </Box>
          </Box>
        </Card>
      </Grid>
    </Grid>
  );
};
