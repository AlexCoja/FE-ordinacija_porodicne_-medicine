import { useQuery } from '@apollo/client';
import { ChangeEvent, useEffect, useState } from 'react';
import moment from 'moment';

// Components //
import { AddDoctor } from './AddDoctor';
import PlusIcon from '@mui/icons-material/AddCircleOutlineTwoTone';
import DeleteTwoToneIcon from '@mui/icons-material/DeleteTwoTone';
import { DeleteDoctor } from './DeleteDoctor';
import CloseIcon from '@mui/icons-material/Close';
import CheckIcon from '@mui/icons-material/Check';

// Types //
import { DoctorType } from '@/components/Dashboards/PerformExaminationContent/PerformExamination/PerformExaminationTable/CreateExamination/types';
import GET_DOCTORS from '@/graphql/queries/getDoctors';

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
import { ROLES } from '@/constants/roles';

export const DoctorsTable = () => {
  const getData = localStorage.getItem('userInfo');
  const userInfo = getData ? JSON.parse(getData) : null;

  const { data: doctorData } = useQuery(GET_DOCTORS, {
    fetchPolicy: 'no-cache'
  });

  const theme = useTheme();

  const [doctorList, setDoctorList] = useState<DoctorType[]>(EMPTY_LIST);

  const [isNewDoctor, setIsNewDoctor] = useState(false);
  const [doctorToDelete, setDoctorToDelete] = useState<DoctorType['id']>('');

  const [page, setPage] = useState<number>(0);
  const [limit, setLimit] = useState<number>(5);

  const applyPagination = (
    tableData: DoctorType[],
    page: number,
    limit: number
  ): DoctorType[] => {
    return tableData.slice(page * limit, page * limit + limit);
  };

  const handlePageChange = (_event: any, newPage: number): void => {
    setPage(newPage);
  };

  const handleLimitChange = (event: ChangeEvent<HTMLInputElement>): void => {
    setLimit(parseInt(event.target.value));
  };

  const handleAddDoctor = () => {
    setIsNewDoctor(true);
  };

  const handleDeleteDoctor = (id: string) => {
    setDoctorToDelete(id);
  };

  const paginatedTableData = applyPagination(doctorList, page, limit);

  useEffect(() => {
    if (doctorData?.doctors.length) {
      setDoctorList(doctorData.doctors);
    }
  }, [doctorData]);

  return (
    <>
      {userInfo.userRole === ROLES.SUPERADMIN && (
        <Button
          onClick={handleAddDoctor}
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
        <CardHeader title={'Available doctors'} />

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
                        <Tooltip title={'Delete doctor'} arrow>
                          <IconButton
                            sx={{
                              '&:hover': {
                                background: theme.colors.error.lighter
                              },
                              color: theme.palette.error.main
                            }}
                            color="inherit"
                            size="small"
                            onClick={() => handleDeleteDoctor(tableData.id)}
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
            count={doctorList.length}
            onPageChange={handlePageChange}
            onRowsPerPageChange={handleLimitChange}
            page={page}
            rowsPerPage={limit}
            rowsPerPageOptions={[5, 10, 25, 30]}
          />
        </Box>
      </Card>

      {/* Invoke AddAppointment modal */}
      {isNewDoctor ? (
        <AddDoctor isOpen={true} setIsNewDoctor={setIsNewDoctor} />
      ) : null}

      {doctorToDelete !== '' ? (
        <DeleteDoctor
          isOpen={true}
          id={doctorToDelete}
          setDoctorToDelete={setDoctorToDelete}
        />
      ) : null}
    </>
  );
};
