import { Grid } from '@mui/material';

import { APR_HEADING, APR_LATEST } from './APR.constants';
import { APRCard } from './APRCard/APRCard.component';
import { APRStyles } from './APR.styles';
import Link from 'next/link';
import { UserTransactionsRoute } from '@/common/routes';

function APR() {
  return (
    <>
      {APR_LATEST.length ? (
        <Grid
          sx={{ px: 4 }}
          container
          direction="row"
          justifyContent="left"
          alignItems="stretch"
          spacing={3}
        >
          <APRStyles.APRHeading>{APR_HEADING}</APRStyles.APRHeading>

          <Grid item xs={12}>
            <Grid
              container
              direction="row"
              justifyContent="left"
              alignItems="stretch"
              spacing={3}
              mb={2}
            >
              {APR_LATEST.map((apr) => (
                <Grid item lg={3} sm={6} xs={12} key={apr.id}>
                  <APRCard
                    id={apr.id}
                    name={apr.name}
                    amount={apr.amount}
                    percent={apr.percent}
                  />
                </Grid>
              )).slice(0, 4)}
            </Grid>
            <Link href={UserTransactionsRoute}>
              <APRStyles.LinkAllTrans> See all</APRStyles.LinkAllTrans>
            </Link>
          </Grid>
        </Grid>
      ) : null}
    </>
  );
}

export default APR;
