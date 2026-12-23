import { ChangeEvent, useEffect, useState } from 'react';
import moment from 'moment';
import { useQuery } from '@apollo/client';

// Components //
import { AddDiagnosis } from './AddDiagnosis';
import PlusIcon from '@mui/icons-material/AddCircleOutlineTwoTone';
import DeleteTwoToneIcon from '@mui/icons-material/DeleteTwoTone';
import { CreateExamination } from './CreateExamination';
import { DeleteDiagnosis } from './DeleteDiagnosis';

/* Types */
import { DiagnosisType } from './types';
import GET_DIAGNOSES from '@/graphql/queries/getDiagnoses';

// Constants //
import {
  TABLE_HEADERS,
  DIJAFNOZA_BUTTON_TEXT,
  EXAMINATION_BUTTON_TEXT,
  EMPTY_DIAGNOSIS_STATE,
  EMPTY_DIAGNOSIS_STATE_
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

export const PerformExaminationTable = () => {
  const theme = useTheme();

  const { data: diagnosisData } = useQuery(GET_DIAGNOSES, {
    fetchPolicy: 'no-cache'
  });

  const [diagnoses, setDiagnoses] = useState<DiagnosisType[]>(
    EMPTY_DIAGNOSIS_STATE
  );
  const [isNewDiagnosis, setIsNewDiagnosis] = useState(false);
  const [isCreateExamination, setIsCreateExamination] = useState(false);
  const [diagnosisToDelete, setDiagnosisToDelete] = useState<DiagnosisType>(
    EMPTY_DIAGNOSIS_STATE_
  );
  const [page, setPage] = useState<number>(0);
  const [limit, setLimit] = useState<number>(5);

  const applyPagination = (
    tableData: DiagnosisType[],
    page: number,
    limit: number
  ): DiagnosisType[] => {
    return tableData.slice(page * limit, page * limit + limit);
  };

  const handlePageChange = (_event: any, newPage: number): void => {
    setPage(newPage);
  };

  const handleLimitChange = (event: ChangeEvent<HTMLInputElement>): void => {
    setLimit(parseInt(event.target.value));
  };

  const handleAddDiagnosis = () => {
    setIsNewDiagnosis(true);
  };

  const handleCreateExamination = () => {
    setIsCreateExamination(true);
  };

  const handleSelectDiagnosisToDelete = (id: string) => {
    setDiagnosisToDelete({ id: id });
  };

  const paginatedTableData = applyPagination(diagnoses, page, limit);

  useEffect(() => {
    if (diagnosisData?.diagnoses.length) {
      setDiagnoses(diagnosisData?.diagnoses);
    }
  }, [diagnosisData]);

  return (
    <>
      <Button
        onClick={handleAddDiagnosis}
        color="primary"
        size="small"
        startIcon={<PlusIcon />}
        sx={{
          px: 1.5,
          py: 1.5,
          mb: 2,
          mr: 2,
          backgroundColor: `${theme.colors.info.main}`,
          color: `white`,
          fontSize: '16px',

          '&:hover': {
            backgroundColor: `${theme.colors.info.light}`,
            color: `${theme.palette.getContrastText(theme.colors.primary.main)}`
          }
        }}
      >
        {DIJAFNOZA_BUTTON_TEXT}
      </Button>

      <Button
        onClick={handleCreateExamination}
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
        {EXAMINATION_BUTTON_TEXT}
      </Button>
      <Card>
        <CardHeader title={'Available diagnoses'} />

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
                        {tableData.diagnosisName
                          ? `${tableData.diagnosisName.substring(0, 100)}...`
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
                        {tableData.createdAt
                          ? //@ts-ignore
                            moment(tableData.createdAt / 1).format(
                              'MMMM D, YYYY, h:mm a'
                            )
                          : 'Unknown Date'}
                      </Typography>
                    </TableCell>
                    <TableCell align="center">
                      <Tooltip title={'Delete diagnosis'} arrow>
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
                            handleSelectDiagnosisToDelete(tableData.id)
                          }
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
            count={diagnoses.length}
            onPageChange={handlePageChange}
            onRowsPerPageChange={handleLimitChange}
            page={page}
            rowsPerPage={limit}
            rowsPerPageOptions={[5, 10, 25, 30]}
          />
        </Box>
      </Card>

      {/* Invoke AddAppointment modal */}
      {isNewDiagnosis ? (
        <AddDiagnosis isOpen={true} setIsNewDiagnosis={setIsNewDiagnosis} />
      ) : null}

      {/* Invoke CreateExamination modal */}
      {isCreateExamination ? (
        <CreateExamination
          isOpen={true}
          setIsCreateExamination={setIsCreateExamination}
        />
      ) : null}

      {/* Invoke DeleteDiagnosis modal */}
      {diagnosisToDelete !== EMPTY_DIAGNOSIS_STATE_ ? (
        <DeleteDiagnosis
          isOpen={true}
          id={diagnosisToDelete.id}
          setDiagnosisToDelete={setDiagnosisToDelete}
        />
      ) : null}
    </>
  );
};
