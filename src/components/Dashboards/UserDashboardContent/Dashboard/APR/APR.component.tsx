import { useEffect, useState } from 'react';
import { UserTransactionsRoute } from '@/common/routes';
import { useAPRProperty, useLatestTransactions } from './hooks';
import { APRTypes } from './APR.types';

/* Components */
import { APRCard } from './APRCard/APRCard.component';
import Link from 'next/link';
import { Grid } from '@mui/material';

/* Constants */
import { APR_HEADING, APR_SEEALL_BTN, APR_SUBHEADING } from './APR.constants';

/* Styles */
import { APRStyles } from './APR.styles';

export const APR = () => {
  const [getLatestContributions, { data: latestContributionsData }] =
    useLatestTransactions();
  const [getPropertyAPR, { data: APRValue }] = useAPRProperty();

  const [latestContributions, setLatestContributions] = useState<APRTypes[]>(
    []
  );
  const [aprValue, setAprValue] = useState('');

  useEffect(() => {
    getLatestContributions();
    getPropertyAPR();
  }, []);

  useEffect(() => {
    if (latestContributionsData) {
      setLatestContributions(latestContributionsData);
    }
  }, [latestContributionsData]);

  useEffect(() => {
    if (APRValue) {
      setAprValue(APRValue);
    }
  }, [APRValue]);

  return (
    <>
      {latestContributions.length ? (
        <Grid
          sx={{ px: 4 }}
          container
          direction="column"
          justifyContent="left"
          alignItems="stretch"
          spacing={3}
        >
          <APRStyles.APRHeading>{APR_HEADING}</APRStyles.APRHeading>
          <APRStyles.APRSubheading>{APR_SUBHEADING}</APRStyles.APRSubheading>

          <Grid item xs={12}>
            <Grid
              container
              direction="row"
              justifyContent="left"
              alignItems="stretch"
              spacing={3}
              mb={2}
            >
              {latestContributions
                .map((apr) => (
                  <Grid item lg={3} sm={6} xs={12} key={apr.id}>
                    <APRCard
                      id={apr.id}
                      dateCreated={apr.dateCreated}
                      amount={apr.amount}
                      percent={aprValue}
                    />
                  </Grid>
                ))
                .slice(0, 4)}
            </Grid>
            {latestContributions.length > 4 ? (
              <Link href={UserTransactionsRoute}>
                <APRStyles.LinkAllTrans>
                  {APR_SEEALL_BTN}
                </APRStyles.LinkAllTrans>
              </Link>
            ) : null}
          </Grid>
        </Grid>
      ) : null}
    </>
  );
};
