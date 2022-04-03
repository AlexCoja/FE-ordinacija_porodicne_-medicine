import { ChangeEvent, useEffect, useState } from 'react';

// Hooks //
import { useProperties } from './hook';

// Types //
import { PropertiesTypes } from './PropertiesTable.types';

// Constants //
import {
  EMPTY_PROPERTIES_STATE,
  PROPERTIES_TABLE_HEADERS
} from './PropertiesTable.constants';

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
  Box
} from '@mui/material';

export const PropertiesTable = () => {
  const [getAllProperties, { data: propertiesData }] = useProperties();

  const [allProperties, setAllProperties] = useState<PropertiesTypes[]>(
    EMPTY_PROPERTIES_STATE
  );

  const [page, setPage] = useState<number>(0);
  const [limit, setLimit] = useState<number>(5);

  const applyPagination = (
    tableData: PropertiesTypes[],
    page: number,
    limit: number
  ): PropertiesTypes[] => {
    return tableData.slice(page * limit, page * limit + limit);
  };

  const handlePageChange = (_event: any, newPage: number): void => {
    setPage(newPage);
  };

  const handleLimitChange = (event: ChangeEvent<HTMLInputElement>): void => {
    setLimit(parseInt(event.target.value));
  };

  const paginatedTableData = applyPagination(allProperties, page, limit);

  useEffect(() => {
    getAllProperties();
  }, []);

  useEffect(() => {
    if (propertiesData) {
      setAllProperties(propertiesData);
    }
  }, [propertiesData]);

  return (
    <Card>
      <CardHeader title={'All Properties'} />
      <Divider />
      <TableContainer>
        <Table>
          <TableHead>
            <TableRow>
              {PROPERTIES_TABLE_HEADERS.map((header) => {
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
                      {tableData.key}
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
                      {tableData.value.length > 255
                        ? tableData.value.substring(0, 100) + ' ...'
                        : tableData.value}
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
                      {tableData.description}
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
                      {tableData.type}
                    </Typography>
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
          count={allProperties.length}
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
