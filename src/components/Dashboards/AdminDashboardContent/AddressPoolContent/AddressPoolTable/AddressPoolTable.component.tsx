import { ChangeEvent, useEffect, useState } from 'react';

// Hooks //
import { useSelector } from '@/store';
import { useAddressPool } from './hook';

// Components //
import { AddNewAddresses } from './AddNewAddresses';

// Types //
import { AddressPoolTypes } from './AddressPoolTable.types';

// Constants //
import {
  ADDRESS_POOL_TABLE_HEADERS,
  ADD_NEW_ADDRESS_BUTTON_TEXT,
  EMPTY_ADDRESS_POOL_STATE
} from './AddressPoolTable.constants';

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
  Button
} from '@mui/material';
import PlusIcon from '@mui/icons-material/AddCircleOutlineTwoTone';

export const AddressPoolTable = () => {
  const [getAddressPool, { data: getAddressPoolData }] = useAddressPool();
  const currentUserRole = useSelector((store) => store.userInfo.role);
  const theme = useTheme();

  const [addressPool, setAddressPool] = useState<AddressPoolTypes[]>(
    EMPTY_ADDRESS_POOL_STATE
  );
  const [isAddNewAddress, setIsAddNewAddress] = useState(false);

  const [page, setPage] = useState<number>(0);
  const [limit, setLimit] = useState<number>(5);

  const applyPagination = (
    tableData: AddressPoolTypes[],
    page: number,
    limit: number
  ): AddressPoolTypes[] => {
    return tableData.slice(page * limit, page * limit + limit);
  };

  const handlePageChange = (_event: any, newPage: number): void => {
    setPage(newPage);
  };

  const handleLimitChange = (event: ChangeEvent<HTMLInputElement>): void => {
    setLimit(parseInt(event.target.value));
  };

  const handleAddNewAddress = () => {
    setIsAddNewAddress(true);
  };

  const paginatedTableData = applyPagination(addressPool, page, limit);

  useEffect(() => {
    getAddressPool();
  }, []);

  useEffect(() => {
    if (getAddressPoolData) {
      setAddressPool(
        getAddressPoolData.length ? getAddressPoolData : EMPTY_ADDRESS_POOL_STATE
      );
    }
  }, [getAddressPoolData]);

  return (
    <>
      {currentUserRole === 'AdminReader' ? null : (
        <Button
          onClick={handleAddNewAddress}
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
          {ADD_NEW_ADDRESS_BUTTON_TEXT}
        </Button>
      )}

      <Card>
        <CardHeader title={'Address pool'} />

        <Divider />
        <TableContainer>
          <Table>
            <TableHead>
              <TableRow>
                {ADDRESS_POOL_TABLE_HEADERS.map((header) => {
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
                        {tableData.userId ? tableData.userId : '-'}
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
                        {tableData.address}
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
                        {tableData.dateCreated.substring(0, 10)}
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
                        {tableData.dateTaken
                          ? tableData.dateTaken.substring(0, 10)
                          : '-'}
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
            count={addressPool.length}
            onPageChange={handlePageChange}
            onRowsPerPageChange={handleLimitChange}
            page={page}
            rowsPerPage={limit}
            rowsPerPageOptions={[5, 10, 25, 30]}
          />
        </Box>
      </Card>

      {/* Invoke AddNewAddress modal */}
      {isAddNewAddress ? (
        <AddNewAddresses
          isOpen={true}
          setIsAddNewAddress={setIsAddNewAddress}
        />
      ) : null}
    </>
  );
};
