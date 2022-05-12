import { ChangeEvent, useEffect, useState } from 'react';

// Hooks //
import { useAllTransactions } from './hooks';
import { useSnackbar } from 'notistack';
import { useSelector } from '@/store';

// Components  //
import { AllTransactionsSwitch } from '../AllTransactionsSwitch';
import { AllTransactionsEditModal } from '../AllTransactionsEditModal';
import { AddNewTransaction } from '../AddNewTransactionModal';

// Types //
import {
  EditTransactionDataTypes,
  TransactionDataTypes
} from './AllTransactionsTable.types';

// Constants //
import {
  ADD_NEW_TRANSACTION,
  ALL_TRANSACTION_TABLE_HEADERS,
  ALL_TRANSACTION_TABLE_HEADERS_ADMIN_READER,
  EMPTY_TRANSACTIONS_OBJECT_STATE
} from './AllTransactionsTable.constants';

// Styles //
import PlusIcon from '@mui/icons-material/AddCircleOutlineTwoTone';
import {
  Divider,
  Box,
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
  Tooltip,
  IconButton,
  useTheme,
  Button,
  Slide
} from '@mui/material';
import EditTwoToneIcon from '@mui/icons-material/EditTwoTone';

export const AllTransactionsTable = () => {
  const { enqueueSnackbar } = useSnackbar();
  const theme = useTheme();
  const [getAllTransactions, { data: allTransactionsList }] =
    useAllTransactions();
  const currentUserRole = useSelector((store) => store.userInfo.role);

  const [openEditModal, setOpenEditModal] = useState(false);
  const [transObj, setTransObj] = useState<EditTransactionDataTypes>(
    EMPTY_TRANSACTIONS_OBJECT_STATE
  );
  const [allTransactions, setAllTransactions] = useState<
    TransactionDataTypes[]
  >([]);

  const [isAddNewTransaction, setIsAddNewTransaction] = useState(false);

  const [page, setPage] = useState<number>(0);
  const [limit, setLimit] = useState<number>(5);

  const applyPagination = (
    tableData: TransactionDataTypes[],
    page: number,
    limit: number
  ): TransactionDataTypes[] => {
    return tableData.slice(page * limit, page * limit + limit);
  };

  const handlePageChange = (_event: any, newPage: number): void => {
    setPage(newPage);
  };

  const handleLimitChange = (event: ChangeEvent<HTMLInputElement>): void => {
    setLimit(parseInt(event.target.value));
  };

  const paginatedTableData = applyPagination(allTransactions, page, limit);

  const saveModalHandler = (
    amount,
    usdAmount,
    dxtaAmount,
    apr,
    date,
    index
  ) => {
    if (amount) {
      allTransactions[index].amount = amount;
    }
    if (usdAmount) {
      allTransactions[index].usdAmount = usdAmount;
    }

    if (dxtaAmount) {
      allTransactions[index].dxtaAmount = dxtaAmount;
    }

    if (apr) {
      allTransactions[index].apr = apr;
    }

    if (date) {
      allTransactions[index].dateCreated = date;
    }

    if (amount || usdAmount || dxtaAmount || apr || date) {
      enqueueSnackbar('Transaction is successfully updated', {
        variant: 'success',
        anchorOrigin: {
          vertical: 'bottom',
          horizontal: 'right'
        },
        autoHideDuration: 3000,
        TransitionComponent: Slide
      });
    }
  };

  const editHandler =
    (
      amount: number,
      usdAmount: number,
      dxtaAmount: number,
      apr: number,
      id: number,
      dateCreated: string,
      i: number
    ) =>
    () => {
      if (!openEditModal) {
        setOpenEditModal(true);
      } else {
        setOpenEditModal(false);
      }

      setTransObj({
        passData: {
          amount: amount,
          usdAmount: usdAmount,
          dxtaAmount: dxtaAmount,
          apr: apr,
          id: id,
          dateCreated: dateCreated,
          index: i
        }
      });
    };

  const closeModal = (e: any) => {
    if (e.target.classList.contains('close-modal-trigger')) {
      setOpenEditModal(false);
    }
  };

  useEffect(() => {
    getAllTransactions();
  }, []);

  useEffect(() => {
    if (allTransactionsList) {
      setAllTransactions(allTransactionsList);
    }
  }, [allTransactionsList]);

  const handleAddNewTransactionModal = () => {
    if (isAddNewTransaction) {
      setIsAddNewTransaction(false);
    } else {
      setIsAddNewTransaction(true);
    }
  };
  return (
    <>
      {currentUserRole === 'AdminEditor' ? (
        <Button
          onClick={handleAddNewTransactionModal}
          color="primary"
          size="small"
          startIcon={<PlusIcon />}
          sx={{
            px: 1.5,
            py: 1.5,
            mb: 2,
            backgroundColor: `${theme.colors.info.main}`,
            color: `white`,
            fontSize: '16px',

            '&:hover': {
              backgroundColor: `${theme.colors.info.light}`,
              color: `${theme.palette.getContrastText(
                theme.colors.primary.main
              )}`
            }
          }}
        >
          {ADD_NEW_TRANSACTION}
        </Button>
      ) : null}

      <Card>
        <CardHeader title={'All transactions'} />
        <Divider />
        <TableContainer style={{ minHeight: '300px' }}>
          <Table>
            <TableHead>
              <TableRow>
                {(currentUserRole === 'AdminReader'
                  ? ALL_TRANSACTION_TABLE_HEADERS_ADMIN_READER
                  : ALL_TRANSACTION_TABLE_HEADERS
                ).map((header) => {
                  return (
                    <TableCell align="center" key={header}>
                      {header}
                    </TableCell>
                  );
                })}
              </TableRow>
            </TableHead>
            <TableBody>
              {paginatedTableData.map((tableData, i) => {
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
                    {currentUserRole === 'AdminEditor' ? (
                      <>
                        <TableCell align="center">
                          <AllTransactionsSwitch
                            currentState={tableData.state}
                            transactionId={tableData.id}
                          />
                        </TableCell>
                        <TableCell align="center">
                          <Tooltip
                            title="Edit Transaction"
                            arrow
                            onClick={editHandler(
                              tableData.amount,
                              tableData.usdAmount,
                              tableData.dxtaAmount,
                              tableData.apr,
                              tableData.id,
                              tableData.dateCreated,
                              i
                            )}
                          >
                            <IconButton
                              sx={{
                                '&:hover': {
                                  background: theme.colors.primary.lighter
                                },
                                color: theme.palette.primary.main
                              }}
                              color="inherit"
                              size="small"
                            >
                              <EditTwoToneIcon fontSize="small" />
                            </IconButton>
                          </Tooltip>
                        </TableCell>
                      </>
                    ) : null}
                  </TableRow>
                );
              })}
            </TableBody>
          </Table>
        </TableContainer>
        <Box p={2}>
          <TablePagination
            component="div"
            count={allTransactions.length}
            onPageChange={handlePageChange}
            onRowsPerPageChange={handleLimitChange}
            page={page}
            rowsPerPage={limit}
            rowsPerPageOptions={[5, 10, 25, 30]}
          />
        </Box>
      </Card>

      {/* Invoke edit modal open */}
      {openEditModal ? (
        <AllTransactionsEditModal
          isOpen={openEditModal}
          passData={transObj.passData}
          closeModal={closeModal}
          saveModal={saveModalHandler}
        />
      ) : null}

      {isAddNewTransaction ? (
        <AddNewTransaction
          isOpen={true}
          setIsAddNewTransaction={setIsAddNewTransaction}
        />
      ) : null}
    </>
  );
};
