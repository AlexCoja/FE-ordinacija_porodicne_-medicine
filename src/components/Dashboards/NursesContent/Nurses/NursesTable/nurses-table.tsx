import { ChangeEvent, useEffect, useState } from 'react';
import moment from 'moment';

// Components //
import { AddNurse } from './AddNurse';
import PlusIcon from '@mui/icons-material/AddCircleOutlineTwoTone';
import DeleteTwoToneIcon from '@mui/icons-material/DeleteTwoTone';
import { DeleteNurse } from './DeleteNurse';
import CloseIcon from '@mui/icons-material/Close';
import CheckIcon from '@mui/icons-material/Check';

// Types //
import { NurseType } from './types';

// Constants //
import { TABLE_HEADERS, ADD_NEW_BUTTON_TEXT, EMPTY_LIST } from './constants';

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
  useTheme,
  Box,
  Button,
  Tooltip,
  IconButton
} from '@mui/material';
import { useQuery } from '@apollo/client';
import GET_NURSES from '@/graphql/queries/getNurses';
import { ROLES } from '@/constants/roles';

export const NursesTable = () => {
  const theme = useTheme();
  const getData = localStorage.getItem('userInfo');
  const userInfo = getData ? JSON.parse(getData) : null;

  const { data: nurseData } = useQuery(GET_NURSES, {
    fetchPolicy: 'no-cache'
  });

  const [nurseList, setNurseList] = useState<NurseType[]>(EMPTY_LIST);

  const [isNewNurse, setIsNewNurse] = useState(false);
  const [nurseToDelete, setNurseToDelete] = useState<NurseType['id']>('');

  const [page, setPage] = useState<number>(0);
  const [limit, setLimit] = useState<number>(5);

  const applyPagination = (
    tableData: NurseType[],
    page: number,
    limit: number
  ): NurseType[] => {
    return tableData.slice(page * limit, page * limit + limit);
  };

  const handlePageChange = (_event: any, newPage: number): void => {
    setPage(newPage);
  };

  const handleLimitChange = (event: ChangeEvent<HTMLInputElement>): void => {
    setLimit(parseInt(event.target.value));
  };

  const handleAddNurse = () => {
    setIsNewNurse(true);
  };

  const handleDeleteNurse = (id: string) => {
    setNurseToDelete(id);
  };

  const paginatedTableData = applyPagination(nurseList, page, limit);

  useEffect(() => {
    if (nurseData?.nurses.length) {
      setNurseList(nurseData.nurses);
    }
  }, [nurseData]);

  return (
    <>
      {userInfo.userRole === ROLES.SUPERADMIN && (
        <Button
          onClick={handleAddNurse}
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
          {ADD_NEW_BUTTON_TEXT}
        </Button>
      )}
      <Card>
        <CardHeader title={'Available nurses'} />

        <Divider />
        <TableContainer>
          <Table>
            <TableHead>
              <TableRow>
                {TABLE_HEADERS.map((header) => {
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
                  <TableRow hover key={tableData.id}>
                    <TableCell align="center">
                      <Typography
                        variant="body1"
                        fontWeight="normal"
                        color="text.primary"
                        gutterBottom
                        noWrap
                      >
                        {tableData.firstName ? tableData.firstName : '-'}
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
                        {tableData.lastName ? tableData.lastName : '-'}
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
                        {tableData.nationalId ? tableData.nationalId : '-'}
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
                        {tableData.dateOfBirth
                          ? tableData.dateOfBirth.substring(0, 10)
                          : '-'}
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
                        {tableData.phoneNumber ? tableData.phoneNumber : '-'}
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
                        {/* @ts-ignore */}
                        {moment(tableData.createdAt / 1).format(
                          'MMMM D, YYYY, h:mm a'
                        )}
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
                        {tableData.isActive ? (
                          <CheckIcon color="success" />
                        ) : (
                          <CloseIcon color="error" />
                        )}
                      </Typography>
                    </TableCell>
                    {userInfo.userRole === ROLES.SUPERADMIN && (
                      <TableCell align="center">
                        <Tooltip title={'Delete patient'} arrow>
                          <IconButton
                            sx={{
                              '&:hover': {
                                background: theme.colors.error.lighter
                              },
                              color: theme.palette.error.main
                            }}
                            color="inherit"
                            size="small"
                            onClick={() => handleDeleteNurse(tableData.id)}
                          >
                            <DeleteTwoToneIcon fontSize="small" />
                          </IconButton>
                        </Tooltip>
                      </TableCell>
                    )}
                  </TableRow>
                );
              })}
            </TableBody>
          </Table>
        </TableContainer>
        <Box p={2}>
          <TablePagination
            component="div"
            count={nurseList.length}
            onPageChange={handlePageChange}
            onRowsPerPageChange={handleLimitChange}
            page={page}
            rowsPerPage={limit}
            rowsPerPageOptions={[5, 10, 25, 30]}
          />
        </Box>
      </Card>

      {/* Invoke AddAppointment modal */}
      {isNewNurse ? (
        <AddNurse isOpen={true} setIsNewNurse={setIsNewNurse} />
      ) : null}

      {nurseToDelete !== '' ? (
        <DeleteNurse
          isOpen={true}
          id={nurseToDelete}
          setNurseToDelete={setNurseToDelete}
        />
      ) : null}
    </>
  );
};
