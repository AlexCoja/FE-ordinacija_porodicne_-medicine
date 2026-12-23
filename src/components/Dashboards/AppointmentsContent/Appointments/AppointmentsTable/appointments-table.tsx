import { useQuery } from '@apollo/client';
import { ChangeEvent, useEffect, useState } from 'react';

// Components //
import { AddAppointment } from './AddAppointment';
import PlusIcon from '@mui/icons-material/AddCircleOutlineTwoTone';
import DeleteTwoToneIcon from '@mui/icons-material/DeleteTwoTone';

// Types //
import { AppointmentType } from './AddAppointment/appointment.types';

// Constants //
import {
  TABLE_HEADERS,
  ADD_NEW_BUTTON_TEXT,
  EMPTY_APPOINTMENT_STATE,
  EMPTY_DELETE_STATE
} from './appointments-table.constants';
import GET_APPOINTMENTS from '@/graphql/queries/getAppointments';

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
import { DeleteAppointment } from './DeleteAppointment';
import { ROLES } from '@/constants/roles';

export const AppointmentsTable = ({ userInfo }: any) => {
  const theme = useTheme();

  const { data: appointmentData } = useQuery(GET_APPOINTMENTS, {
    variables: {
      doctorId: userInfo?.userRole === ROLES.DOCTOR ? userInfo.id : null
    },
    fetchPolicy: 'no-cache'
  });

  const [appointmentList, setAppointmentList] = useState<AppointmentType[]>(
    EMPTY_APPOINTMENT_STATE
  );

  const [isNewAppointment, setIsNewAppointment] = useState(false);
  const [appointmentToDelete, setAppointmentToDelete] =
    useState<AppointmentType>(EMPTY_DELETE_STATE);

  const [page, setPage] = useState<number>(0);
  const [limit, setLimit] = useState<number>(5);

  const applyPagination = (
    tableData: AppointmentType[],
    page: number,
    limit: number
  ): AppointmentType[] => {
    return tableData.slice(page * limit, page * limit + limit);
  };

  const handlePageChange = (_event: any, newPage: number): void => {
    setPage(newPage);
  };

  const handleLimitChange = (event: ChangeEvent<HTMLInputElement>): void => {
    setLimit(parseInt(event.target.value));
  };

  const handleAddAppointment = () => {
    setIsNewAppointment(true);
  };

  const handleSelectAppointmentToDelete = (id: string) => {
    setAppointmentToDelete({ id: id });
  };

  const paginatedTableData = applyPagination(appointmentList, page, limit);

  useEffect(() => {
    if (appointmentData?.appointments.length) {
      setAppointmentList(appointmentData.appointments);
    }
  }, [appointmentData]);

  return (
    <>
      {userInfo?.userRole !== ROLES.DOCTOR && (
        <Button
          onClick={handleAddAppointment}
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
        <CardHeader title={'Scheduled appointments'} />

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
                        {tableData.patient ? tableData.patient : '-'}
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
                        {tableData.doctor}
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
                        {tableData.nurse}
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
                        {tableData?.appointmentDate?.substring(0, 10)}
                      </Typography>
                    </TableCell>
                    {userInfo?.userRole !== ROLES.DOCTOR && (
                      <TableCell align="center">
                        <Tooltip title={'Delete appointment'} arrow>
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
                              handleSelectAppointmentToDelete(tableData.id)
                            }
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
            count={appointmentList.length}
            onPageChange={handlePageChange}
            onRowsPerPageChange={handleLimitChange}
            page={page}
            rowsPerPage={limit}
            rowsPerPageOptions={[5, 10, 25, 30]}
          />
        </Box>
      </Card>

      {/* Invoke AddAppointment modal */}
      {isNewAppointment ? (
        <AddAppointment
          isOpen={true}
          setIsNewAppointment={setIsNewAppointment}
        />
      ) : null}

      {/* Invoke BanUser modal */}
      {appointmentToDelete !== EMPTY_DELETE_STATE ? (
        <DeleteAppointment
          isOpen={true}
          id={appointmentToDelete.id}
          setAppointmentToDelete={setAppointmentToDelete}
        />
      ) : null}
    </>
  );
};
