import { useQuery } from '@apollo/client';
import moment from 'moment';
import { ChangeEvent, useEffect, useState } from 'react';

// Components //
import { AddPatient } from './AddPatient';
import PlusIcon from '@mui/icons-material/AddCircleOutlineTwoTone';
import DeleteTwoToneIcon from '@mui/icons-material/DeleteTwoTone';
import { DeletePatient } from './DeletePatient';
import CloseIcon from '@mui/icons-material/Close';
import CheckIcon from '@mui/icons-material/Check';

// Types //
import { PatientType } from './types';
import GET_PATIENTS from '@/graphql/queries/getPatients';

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

export const PatientsTable = () => {
  const { data: patientData } = useQuery(GET_PATIENTS, {
    fetchPolicy: 'no-cache'
  });

  const theme = useTheme();

  const [patientList, setPatientList] = useState<PatientType[]>(EMPTY_LIST);

  const [isNewPatient, setIsNewPatient] = useState(false);
  const [patientToDelete, setPatientToDelete] = useState<PatientType['id']>('');

  const [page, setPage] = useState<number>(0);
  const [limit, setLimit] = useState<number>(5);

  const applyPagination = (
    tableData: PatientType[],
    page: number,
    limit: number
  ): PatientType[] => {
    return tableData.slice(page * limit, page * limit + limit);
  };

  const handlePageChange = (_event: any, newPage: number): void => {
    setPage(newPage);
  };

  const handleLimitChange = (event: ChangeEvent<HTMLInputElement>): void => {
    setLimit(parseInt(event.target.value));
  };

  const handleAddPatient = () => {
    setIsNewPatient(true);
  };

  const handleDeletePatient = (id: string) => {
    setPatientToDelete(id);
  };

  const paginatedTableData = applyPagination(patientList, page, limit);

  useEffect(() => {
    if (patientData?.patients.length) {
      setPatientList(patientData.patients);
    }
  }, [patientData]);

  return (
    <>
      <Button
        onClick={handleAddPatient}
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
            color: `${theme.palette.getContrastText(theme.colors.primary.main)}`
          }
        }}
      >
        {ADD_NEW_BUTTON_TEXT}
      </Button>

      <Card>
        <CardHeader title={'Available patients'} />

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
                          onClick={() => handleDeletePatient(tableData.id)}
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
            count={patientList.length}
            onPageChange={handlePageChange}
            onRowsPerPageChange={handleLimitChange}
            page={page}
            rowsPerPage={limit}
            rowsPerPageOptions={[5, 10, 25, 30]}
          />
        </Box>
      </Card>

      {/* Invoke AddAppointment modal */}
      {isNewPatient ? (
        <AddPatient isOpen={true} setIsNewPatient={setIsNewPatient} />
      ) : null}

      {patientToDelete !== '' ? (
        <DeletePatient
          isOpen={true}
          id={patientToDelete}
          setPatientToDelete={setPatientToDelete}
        />
      ) : null}
    </>
  );
};
