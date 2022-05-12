import { ChangeEvent, useEffect, useState } from 'react';

// Hooks //
import { useUserTransactions } from './hooks';

// Components //
import Label from '@/components/ThemeComponents/Label';

// Types //
import {
  Filters,
  TransactionDataTypes,
  UserTableStatus
} from './UserTransactionsTable.types';

// Constants //
import { statusOptions } from './UserTransactionTable.constants';

// Styles //
import {
  Divider,
  Box,
  FormControl,
  InputLabel,
  Card,
  Table,
  TableBody,
  TableCell,
  TableHead,
  TablePagination,
  TableRow,
  TableContainer,
  Select,
  MenuItem,
  Typography,
  CardHeader,
  Tooltip
} from '@mui/material';

export const UserTransactionsTable = () => {
  const [getUserTransactions, { data: userTransactionsList }] =
    useUserTransactions();
  const [userTransactions, setUserTransactions] = useState<
    TransactionDataTypes[]
  >([]);

  const [page, setPage] = useState<number>(0);
  const [limit, setLimit] = useState<number>(5);
  const [filters, setFilters] = useState<Filters>({
    status: null
  });

  const getStatusLabel = (userTableStatus: UserTableStatus): JSX.Element => {
    const map = {
      canceled: {
        text: 'Cancelled',
        color: 'error'
      },
      success: {
        text: 'Success',
        color: 'success'
      },
      pending: {
        text: 'Pending',
        color: 'warning'
      }
    };

    const { text, color }: any = map[userTableStatus];

    return <Label color={color}>{text}</Label>;
  };

  const applyFilters = (
    tableData: TransactionDataTypes[],
    filters: Filters
  ): TransactionDataTypes[] => {
    return tableData.filter((data: TransactionDataTypes) => {
      let matches = true;

      if (filters.status && data.state.toLocaleLowerCase() !== filters.status) {
        matches = false;
      }

      return matches;
    });
  };

  const applyPagination = (
    tableData: TransactionDataTypes[],
    page: number,
    limit: number
  ): TransactionDataTypes[] => {
    return tableData.slice(page * limit, page * limit + limit);
  };

  const handleStatusChange = (e: ChangeEvent<HTMLInputElement>): void => {
    let value = null;

    if (e.target.value !== 'all') {
      value = e.target.value;
    }

    setFilters((prevFilters) => ({
      ...prevFilters,
      status: value
    }));
  };

  const handlePageChange = (_event: any, newPage: number): void => {
    setPage(newPage);
  };

  const handleLimitChange = (event: ChangeEvent<HTMLInputElement>): void => {
    setLimit(parseInt(event.target.value));
  };

  const filteredTableData = applyFilters(userTransactions, filters);
  const paginatedTableData = applyPagination(filteredTableData, page, limit);

  useEffect(() => {
    getUserTransactions();
  }, []);

  useEffect(() => {
    if (userTransactionsList) {
      setUserTransactions(
        userTransactionsList.length ? userTransactionsList : []
      );
    }
  }, [userTransactionsList]);

  return (
    <Card>
      <CardHeader
        action={
          <Box width={150}>
            <FormControl fullWidth variant="outlined">
              <InputLabel>{'Status'}</InputLabel>
              <Select
                value={filters.status || 'all'}
                onChange={handleStatusChange}
                label={'Status'}
                autoWidth
              >
                {statusOptions.map((statusOption) => (
                  <MenuItem key={statusOption.id} value={statusOption.id}>
                    {statusOption.name}
                  </MenuItem>
                ))}
              </Select>
            </FormControl>
          </Box>
        }
        title={'Latest transactions'}
      />

      <Divider />
      <TableContainer>
        <Table>
          <TableHead>
            <TableRow>
              <TableCell align="center">{'Address'}</TableCell>
              <TableCell align="center">{'Amount'}</TableCell>
              <TableCell align="center">{'USD Amount'}</TableCell>
              <TableCell align="center">{'DXTA Amount'}</TableCell>
              <TableCell align="center">{'APR'}</TableCell>
              <TableCell align="center">{'TX Hash'}</TableCell>
              <TableCell align="center">{'Date Created'}</TableCell>
              <TableCell align="center">{'Status'}</TableCell>
            </TableRow>
          </TableHead>
          <TableBody>
            {paginatedTableData.map((tableData) => {
              return (
                <TableRow hover key={tableData.txHash}>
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
                  <TableCell align="center">
                    <Typography
                      variant="body1"
                      fontWeight="normal"
                      color="text.primary"
                      gutterBottom
                      noWrap
                    >
                      {tableData.apr}
                    </Typography>
                  </TableCell>
                  <TableCell align="center">
                    <Tooltip title={tableData.txHash} arrow>
                      <Typography
                        variant="body1"
                        fontWeight="normal"
                        color="text.primary"
                        gutterBottom
                        noWrap
                      >
                        {tableData.txHash.length > 20
                          ? tableData.txHash.substring(0, 20) + ' ...'
                          : tableData.txHash}
                      </Typography>
                    </Tooltip>
                  </TableCell>
                  <TableCell align="center">
                    <Typography
                      variant="body1"
                      fontWeight="normal"
                      color="text.primary"
                      gutterBottom
                      noWrap
                    >
                      {tableData.dateCreated.substring(0, 10)}
                    </Typography>
                  </TableCell>
                  <TableCell align="center">
                    {getStatusLabel(
                      tableData.state === 'Success'
                        ? 'success'
                        : tableData.state === 'Pending'
                        ? 'pending'
                        : 'canceled'
                    )}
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
          count={filteredTableData.length}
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
