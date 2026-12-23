import { ChangeEvent, useEffect, useState } from 'react';
import { useQuery } from '@apollo/client';
import moment from 'moment';

// Components //
import DeleteTwoToneIcon from '@mui/icons-material/DeleteTwoTone';
import { DeleteExamination } from './DeleteExamination';

// Types //
import { ExaminationType } from './types';
import GET_EXAMINATIONS from '@/graphql/queries/getExaminations';

// Constants //
import {
  TABLE_HEADERS,
  EMPTY_DELETE_STATE,
  EMPTY_EXAMINATION_LIST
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
  Tooltip,
  IconButton
} from '@mui/material';

export const CompletedExaminationsTable = () => {
  const theme = useTheme();

  const { data: examinationData } = useQuery(GET_EXAMINATIONS, {
    fetchPolicy: 'no-cache'
  });

  const [examinationList, setExaminationList] = useState<ExaminationType[]>(
    EMPTY_EXAMINATION_LIST
  );
  const [examinationToDelete, setExaminationToDelete] =
    useState<ExaminationType>(EMPTY_DELETE_STATE);

  const [page, setPage] = useState<number>(0);
  const [limit, setLimit] = useState<number>(5);

  const applyPagination = (
    tableData: ExaminationType[],
    page: number,
    limit: number
  ): ExaminationType[] => {
    return tableData.slice(page * limit, page * limit + limit);
  };

  const handlePageChange = (_event: any, newPage: number): void => {
    setPage(newPage);
  };

  const handleLimitChange = (event: ChangeEvent<HTMLInputElement>): void => {
    setLimit(parseInt(event.target.value));
  };

  const handleDeleteExamination = (id: string) => {
    setExaminationToDelete({ id: id });
  };

  const paginatedTableData = applyPagination(examinationList, page, limit);

  useEffect(() => {
    if (examinationData?.examinations.length) {
      setExaminationList(examinationData?.examinations);
    }
  }, [examinationData]);

  return (
    <>
      <Card>
        <CardHeader title={'Completed examinations'} />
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
                        {tableData.doctor ? tableData.doctor : '-'}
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
                        {tableData.diagnosis ? tableData.diagnosis : '-'}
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
                      <Tooltip title={'Delete examination'} arrow>
                        <IconButton
                          sx={{
                            '&:hover': {
                              background: theme.colors.error.lighter
                            },
                            color: theme.palette.error.main
                          }}
                          color="inherit"
                          size="small"
                          onClick={() => handleDeleteExamination(tableData.id)}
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
            count={examinationList.length}
            onPageChange={handlePageChange}
            onRowsPerPageChange={handleLimitChange}
            page={page}
            rowsPerPage={limit}
            rowsPerPageOptions={[5, 10, 25, 30]}
          />
        </Box>
      </Card>

      {/* Invoke BanUser modal */}
      {examinationToDelete !== EMPTY_DELETE_STATE ? (
        <DeleteExamination
          isOpen={true}
          id={examinationToDelete.id}
          setExaminationToDelete={setExaminationToDelete}
        />
      ) : null}
    </>
  );
};
