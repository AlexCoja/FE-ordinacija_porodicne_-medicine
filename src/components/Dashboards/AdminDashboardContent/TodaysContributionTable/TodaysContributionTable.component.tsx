import { ChangeEvent, useEffect, useState } from 'react';

// Hooks //
import { useTodaysContributions } from './hook';

// Types //
import { TodayContributionsTypes } from './TodaysContributionTable.types';

// Constants //
import {
  EMPTY_TODAYS_CONTRIBUTIONS_STATE,
  TODAY_CONTRIBUTIONS_TABLE_HEADERS
} from './TodaysContributionTable.constants';

// Styles //
import {
  Divider,
  Card,
  Table,
  TableBody,
  TableCell,
  TableHead,
  TablePagination,
  TableRow,
  TableContainer,
  Typography,
  CardHeader,
  Box
} from '@mui/material';

export const TodaysContriubtionsTable = () => {
  const [getTodaysContributions, { data: todaysContributionsData }] =
    useTodaysContributions();

  const [todaysContribution, setTodaysContributions] = useState<
    TodayContributionsTypes[]
  >(EMPTY_TODAYS_CONTRIBUTIONS_STATE);

  const [page, setPage] = useState<number>(0);
  const [limit, setLimit] = useState<number>(5);

  const applyPagination = (
    tableData: TodayContributionsTypes[],
    page: number,
    limit: number
  ): TodayContributionsTypes[] => {
    return tableData.slice(page * limit, page * limit + limit);
  };

  const handlePageChange = (_event: any, newPage: number): void => {
    setPage(newPage);
  };

  const handleLimitChange = (event: ChangeEvent<HTMLInputElement>): void => {
    setLimit(parseInt(event.target.value));
  };

  const paginatedTableData = applyPagination(todaysContribution, page, limit);

  useEffect(() => {
    getTodaysContributions();
  }, []);

  useEffect(() => {
    if (todaysContributionsData) {
      setTodaysContributions(
        todaysContributionsData.length
          ? todaysContributionsData
          : EMPTY_TODAYS_CONTRIBUTIONS_STATE
      );
    }
  }, [todaysContributionsData]);

  return (
    <Card>
      <CardHeader title={'Todays Contributions'} />
      <Divider />
      <TableContainer>
        <Table>
          <TableHead>
            <TableRow>
              {TODAY_CONTRIBUTIONS_TABLE_HEADERS.map((header) => {
                return (
                  <TableCell align="center" key={header}>
                    {header}
                  </TableCell>
                );
              })}
            </TableRow>
          </TableHead>
          <TableBody>
            {paginatedTableData.map((tableData) => {
              return (
                <TableRow hover key={Math.random()}>
                  <TableCell align="center">
                    <Typography
                      variant="body1"
                      fontWeight="normal"
                      color="text.primary"
                      gutterBottom
                      noWrap
                    >
                      {tableData.userEmail}
                    </Typography>
                  </TableCell>
                  <TableCell align="center">
                    <Typography
                      variant="body1"
                      fontWeight="normal"
                      color="text.primary"
                      gutterBottom
                      noWrap
                    >
                      {tableData.address}
                    </Typography>
                  </TableCell>
                  <TableCell align="center">
                    <Typography
                      variant="body1"
                      fontWeight="normal"
                      color="text.primary"
                      gutterBottom
                      noWrap
                    >
                      {tableData.amount}
                    </Typography>
                  </TableCell>
                  <TableCell align="center">
                    <Typography
                      variant="body1"
                      fontWeight="normal"
                      color="text.primary"
                      gutterBottom
                      noWrap
                    >
                      {tableData.usdAmount}
                    </Typography>
                  </TableCell>
                  <TableCell align="center">
                    <Typography
                      variant="body1"
                      fontWeight="normal"
                      color="text.primary"
                      gutterBottom
                      noWrap
                    >
                      {tableData.dxtaAmount}
                    </Typography>
                  </TableCell>
                </TableRow>
              );
            })}
          </TableBody>
        </Table>
      </TableContainer>
      <Box p={2}>
        <TablePagination
          component="div"
          count={todaysContribution.length}
          onPageChange={handlePageChange}
          onRowsPerPageChange={handleLimitChange}
          page={page}
          rowsPerPage={limit}
          rowsPerPageOptions={[5, 10, 25, 30]}
        />
      </Box>
    </Card>
  );
};
