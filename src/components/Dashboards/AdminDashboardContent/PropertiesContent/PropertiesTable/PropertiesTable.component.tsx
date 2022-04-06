import { ChangeEvent, useEffect, useState } from 'react';

// Hooks //
import { useProperties } from './hook';

// Types //
import { EditPropertiesTypes, PropertiesTypes } from './PropertiesTable.types';

// Constants //
import {
  EMPTY_PROPERTIES_EDIT_STATE,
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
  Box,
  Tooltip,
  IconButton,
  useTheme
} from '@mui/material';
import EditTwoToneIcon from '@mui/icons-material/EditTwoTone';
import { EditPropertyModal } from './EditProperty';

export const PropertiesTable = () => {
  const theme = useTheme();

  const [getAllProperties, { data: propertiesData }] = useProperties();
  const [allProperties, setAllProperties] = useState<PropertiesTypes[]>(
    EMPTY_PROPERTIES_STATE
  );

  const [editData, setEditData] = useState<EditPropertiesTypes>(
    EMPTY_PROPERTIES_EDIT_STATE
  );
  const [isEditModalOpen, setIsEditModalOpen] = useState(false);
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

  const updateEntries = (value: string, description: string, index: number) => {
    if (value) {
      allProperties[index].value = value;
    }
    if (description) {
      allProperties[index].description = description;
    }
  };

  const onEditHandler =
    (id: number, value: string, description: string, index: number) => () => {
      setEditData({
        id: id,
        value: value,
        description: description,
        index: index
      });
      setIsEditModalOpen(true);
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
    <>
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
              {paginatedTableData.map((tableData, index) => {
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
                      <Tooltip title={tableData.value} arrow>
                        <Typography
                          variant="body1"
                          fontWeight="normal"
                          color="text.primary"
                          gutterBottom
                          noWrap
                        >
                          {tableData.value.length > 255
                            ? tableData.value.substring(0, 80) + ' ...'
                            : tableData.value}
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
                    <TableCell align="center">
                      <Tooltip
                        title="Edit Property"
                        arrow
                        onClick={onEditHandler(
                          tableData.id,
                          tableData.value,
                          tableData.description,
                          index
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

      {/* Invoke Properties Edit modal */}
      {isEditModalOpen ? (
        <EditPropertyModal
          isOpen={isEditModalOpen}
          setIsEditModalOpen={setIsEditModalOpen}
          editData={editData}
          updateEntries={updateEntries}
        />
      ) : null}
    </>
  );
};
