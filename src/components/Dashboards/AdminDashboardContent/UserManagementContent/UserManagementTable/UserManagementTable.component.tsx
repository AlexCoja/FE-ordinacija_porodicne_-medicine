import { ChangeEvent, useEffect, useState } from 'react';

// Hooks //
import { useUsers } from './hooks';
import { useSelector } from '@/store';

// Components //
import Label from '@/components/ThemeComponents/Label';
import { RequestChangePassword } from './RequestChangePass';
import { BanUser } from './BanUser';
import { AddNewUser } from './AddNewUser';
import { GDPRPolicy } from './GDPR Policy';

// Types //
import {
  UserRoleStatus,
  UsersTypes,
  UserTableStatus
} from './UserManagementTable.types';
import { BanUserDataTypes } from './BanUser/BanUser.types';

// Constants //
import {
  ADD_NEW_USER_BUTTON_TEXT,
  BAN_USER_DATA_EMPTY_STATE,
  BAN_USER_TOOLTIP,
  EDIT_BUTTON_TOOLTIP,
  EMPTY_USERS_LIST,
  GDPR_USER_TOOLTIP,
  USER_MANAGEMENT_TABLE_HEADERS,
  USER_MANAGEMENT_TABLE_HEADERS_ADMIN_READER
} from './UserManagementTable.constants';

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
  Tooltip,
  IconButton,
  useTheme,
  Box,
  Button
} from '@mui/material';
import EditTwoToneIcon from '@mui/icons-material/EditTwoTone';
import DeleteTwoToneIcon from '@mui/icons-material/DeleteTwoTone';
import PlusIcon from '@mui/icons-material/AddCircleOutlineTwoTone';
import PolicyTwoToneIcon from '@mui/icons-material/PolicyTwoTone';

export const UserManagementTable = () => {
  const [getAllUsers, { data: usersList }] = useUsers();
  const currentUserRole = useSelector((store) => store.userInfo.role);
  const theme = useTheme();

  const [allUsers, setAllUsers] = useState<UsersTypes[]>(EMPTY_USERS_LIST);
  const [changePassEmail, setChangePassEmail] = useState('');
  const [banUserData, setBanUserData] = useState<BanUserDataTypes>(
    BAN_USER_DATA_EMPTY_STATE
  );
  const [isAddNewUser, setIsAddNewUser] = useState(false);
  const [GDPRData, setGDPRData] = useState('');

  const [page, setPage] = useState<number>(0);
  const [limit, setLimit] = useState<number>(5);

  const getStatusLabel = (userTableStatus: UserTableStatus): JSX.Element => {
    const map = {
      banned: {
        text: 'Banned',
        color: 'error'
      },
      created: {
        text: 'Created',
        color: 'secondary'
      },
      emailConfirmed: {
        text: 'Email Confirmed',
        color: 'warning'
      },
      kycFailed: {
        text: 'KYC Failed',
        color: 'error'
      },
      kycPending: {
        text: 'KYC Pending',
        color: 'info'
      },
      kycConfirmed: {
        text: 'KYC Confirmed',
        color: 'success'
      },
      active: {
        text: 'Active',
        color: 'success'
      }
    };

    const { text, color }: any = map[userTableStatus];

    return <Label color={color}>{text}</Label>;
  };

  const getUserRoleLabel = (userRoleLabel: UserRoleStatus): JSX.Element => {
    const map = {
      adminEditor: {
        text: 'AdminEditor',
        color: 'success'
      },
      adminReader: {
        text: 'AdminReader',
        color: 'warning'
      },
      user: {
        text: 'User',
        color: 'info'
      }
    };

    const { text, color }: any = map[userRoleLabel];

    return <Label color={color}>{text}</Label>;
  };

  const applyPagination = (
    tableData: UsersTypes[],
    page: number,
    limit: number
  ): UsersTypes[] => {
    return tableData.slice(page * limit, page * limit + limit);
  };

  const handlePageChange = (_event: any, newPage: number): void => {
    setPage(newPage);
  };

  const handleLimitChange = (event: ChangeEvent<HTMLInputElement>): void => {
    setLimit(parseInt(event.target.value));
  };

  const handleChangePassword = (userEmail: string) => {
    setChangePassEmail(userEmail);
  };

  const handleBannedUser = (userId: string, userEmail: string) => {
    setBanUserData({ userId: userId, userEmail: userEmail });
  };

  const handleAddNewUser = () => {
    setIsAddNewUser(true);
  };

  const handleAnonymiseUser = (userId: string) => {
    setGDPRData(userId);
  };

  const paginatedTableData = applyPagination(allUsers, page, limit);

  useEffect(() => {
    getAllUsers();
  }, []);

  useEffect(() => {
    if (usersList) {
      setAllUsers(usersList);
    }
  }, [usersList]);

  return (
    <>
      {currentUserRole === 'AdminReader' ? null : (
        <Button
          onClick={handleAddNewUser}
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
          {ADD_NEW_USER_BUTTON_TEXT}
        </Button>
      )}

      <Card>
        <CardHeader title={'All Users'} />

        <Divider />
        <TableContainer>
          <Table>
            <TableHead>
              <TableRow>
                {(currentUserRole === 'AdminReader'
                  ? USER_MANAGEMENT_TABLE_HEADERS_ADMIN_READER
                  : USER_MANAGEMENT_TABLE_HEADERS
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
                        {tableData.email}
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
                        {getUserRoleLabel(
                          tableData.roles[0] === 'AdminEditor'
                            ? 'adminEditor'
                            : tableData.roles[0] === 'AdminReader'
                            ? 'adminReader'
                            : 'user'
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
                        {tableData.twoFactorAuth ? 'Yes' : 'No'}
                      </Typography>
                    </TableCell>
                    <TableCell align="center">
                      {tableData.banned
                        ? getStatusLabel('banned')
                        : getStatusLabel(
                            tableData.state === 'Created'
                              ? 'created'
                              : tableData.state === 'EmailConfirmed'
                              ? 'emailConfirmed'
                              : tableData.state === 'KycPending'
                              ? 'kycPending'
                              : tableData.state === 'KycConfirmed'
                              ? 'kycConfirmed'
                              : tableData.state === 'KycFailed'
                              ? 'kycFailed'
                              : 'active'
                          )}
                    </TableCell>
                    {currentUserRole === 'AdminReader' ? null : (
                      <TableCell align="center">
                        <Tooltip title={EDIT_BUTTON_TOOLTIP} arrow>
                          <IconButton
                            sx={{
                              '&:hover': {
                                background: theme.colors.primary.lighter
                              },
                              color: theme.palette.primary.main
                            }}
                            color="inherit"
                            size="small"
                            onClick={() =>
                              handleChangePassword(tableData.email)
                            }
                          >
                            <EditTwoToneIcon fontSize="small" />
                          </IconButton>
                        </Tooltip>
                        <Tooltip title={BAN_USER_TOOLTIP} arrow>
                          <IconButton
                            sx={{
                              '&:hover': {
                                background: theme.colors.error.lighter
                              },
                              color: theme.palette.error.main
                            }}
                            color="inherit"
                            size="small"
                            onClick={() =>
                              handleBannedUser(tableData.id, tableData.email)
                            }
                          >
                            <DeleteTwoToneIcon fontSize="small" />
                          </IconButton>
                        </Tooltip>
                        <Tooltip title={GDPR_USER_TOOLTIP} arrow>
                          <IconButton
                            sx={{
                              '&:hover': {
                                background: theme.colors.alpha.black
                              },
                              color: theme.palette.primary.main
                            }}
                            color="inherit"
                            size="small"
                            onClick={() => handleAnonymiseUser(tableData.id)}
                          >
                            <PolicyTwoToneIcon fontSize="small" />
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
            count={allUsers.length}
            onPageChange={handlePageChange}
            onRowsPerPageChange={handleLimitChange}
            page={page}
            rowsPerPage={limit}
            rowsPerPageOptions={[5, 10, 25, 30]}
          />
        </Box>
      </Card>

      {/* Invoke Change Password modal */}
      {changePassEmail ? (
        <RequestChangePassword
          isOpen={true}
          userEmail={changePassEmail}
          setChangePassEmail={setChangePassEmail}
        />
      ) : null}

      {/* Invoke BanUser modal */}
      {banUserData !== BAN_USER_DATA_EMPTY_STATE ? (
        <BanUser
          isOpen={true}
          userId={banUserData.userId}
          userEmail={banUserData.userEmail}
          setBanUserData={setBanUserData}
        />
      ) : null}

      {/* Invoke AddNewUser modal */}
      {isAddNewUser ? (
        <AddNewUser isOpen={true} setIsAddNewUser={setIsAddNewUser} />
      ) : null}

      {/* Invoke GDPR User modal */}
      {GDPRData ? (
        <GDPRPolicy isOpen={true} userId={GDPRData} setGDPRData={setGDPRData} />
      ) : null}
    </>
  );
};
