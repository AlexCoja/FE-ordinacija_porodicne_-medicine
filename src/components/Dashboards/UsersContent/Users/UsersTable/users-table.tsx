import { useQuery } from '@apollo/client';
import { ChangeEvent, useEffect, useState } from 'react';

// Components //
import { AddUser } from './AddUser';
import PlusIcon from '@mui/icons-material/AddCircleOutlineTwoTone';
import DeleteTwoToneIcon from '@mui/icons-material/DeleteTwoTone';
import CloseIcon from '@mui/icons-material/Close';
import CheckIcon from '@mui/icons-material/Check';

// Constants //
import {
  TABLE_HEADERS,
  EMPTY_APPOINTMENT_STATE,
  EMPTY_DELETE_STATE,
  NEW_USER
} from './constants';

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
import { DeleteUser } from './DeleteUser';
import GET_USERS from '@/graphql/queries/getUsers';
import { UserType } from './AddUser/types';
import { ROLES, getRoleLabel } from '@/constants/roles';

export const UsersTable = ({ userInfo }: any) => {
  const theme = useTheme();

  const { data: userData } = useQuery(GET_USERS, {
    fetchPolicy: 'no-cache'
  });

  const [userList, setUserList] = useState<UserType[]>(EMPTY_APPOINTMENT_STATE);

  const [isNewUser, setIsNewUser] = useState(false);
  const [userToDelete, setUserToDelete] =
    useState<UserType>(EMPTY_DELETE_STATE);

  const [page, setPage] = useState<number>(0);
  const [limit, setLimit] = useState<number>(5);

  const applyPagination = (
    tableData: UserType[],
    page: number,
    limit: number
  ): UserType[] => {
    return tableData.slice(page * limit, page * limit + limit);
  };

  const handlePageChange = (_event: any, newPage: number): void => {
    setPage(newPage);
  };

  const handleLimitChange = (event: ChangeEvent<HTMLInputElement>): void => {
    setLimit(parseInt(event.target.value));
  };

  const handleAddUser = () => {
    setIsNewUser(true);
  };

  const handleSelectUserToDelete = (id: string) => {
    setUserToDelete({ id: id });
  };

  const paginatedTableData = applyPagination(userList, page, limit);

  useEffect(() => {
    if (userData?.users.length) {
      setUserList(userData?.users);
    }
  }, [userData]);

  return (
    <>
      {userInfo.userRole !== ROLES.DOCTOR && (
        <Button
          onClick={handleAddUser}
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
          {NEW_USER}
        </Button>
      )}

      <Card>
        <CardHeader title={'All users in the system'} />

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
                        {tableData.email ? tableData.email : '-'}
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
                        {tableData.userRole
                          ? getRoleLabel(tableData.userRole)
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
                        {tableData.isActive ? (
                          <CheckIcon color="success" />
                        ) : (
                          <CloseIcon color="error" />
                        )}
                      </Typography>
                    </TableCell>
                    <TableCell align="center">
                      <Tooltip title={'Delete user'} arrow>
                        <IconButton
                          sx={{
                            '&:hover': {
                              background: theme.colors.error.lighter
                            },
                            color: theme.palette.error.main
                          }}
                          color="inherit"
                          size="small"
                          onClick={() => handleSelectUserToDelete(tableData.id)}
                        >
                          <DeleteTwoToneIcon fontSize="small" />
                        </IconButton>
                      </Tooltip>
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
            count={userList.length}
            onPageChange={handlePageChange}
            onRowsPerPageChange={handleLimitChange}
            page={page}
            rowsPerPage={limit}
            rowsPerPageOptions={[5, 10, 25, 30]}
          />
        </Box>
      </Card>

      {/* Invoke AddAppointment modal */}
      {isNewUser ? <AddUser isOpen={true} setIsNewUser={setIsNewUser} /> : null}

      {/* Invoke BanUser modal */}
      {userToDelete !== EMPTY_DELETE_STATE ? (
        <DeleteUser
          isOpen={true}
          id={userToDelete.id}
          setUserToDelete={setUserToDelete}
        />
      ) : null}
    </>
  );
};
