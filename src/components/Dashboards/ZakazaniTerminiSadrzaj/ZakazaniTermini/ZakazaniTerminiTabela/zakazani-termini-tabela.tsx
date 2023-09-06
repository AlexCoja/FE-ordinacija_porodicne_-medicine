import { ChangeEvent, useEffect, useState } from 'react';

// Hooks //
import { useZakazaniTerminiHook } from './hook';

// Components //
import { AddNewAddresses } from './AddNewAddresses';

// Types //
import { TipoviZaPodatke } from './hook/zakazivaniTermin.types';

// Constants //
import {
  TABLE_HEADERS,
  NOVI_PREGLED_BUTTON_TEXT,
  EMPTY_ZAKAZIVANJE_TERMINA_STATE
} from './zakazani-termini-tabela.constants';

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

export const ZakazaniTerminiTabela = () => {
  const [dohvatiSveZakazaneTermine, { data: zakazaniTermini }] =
    useZakazaniTerminiHook();
  const theme = useTheme();

  const [addressPool, setAddressPool] = useState<TipoviZaPodatke[]>(
    EMPTY_ZAKAZIVANJE_TERMINA_STATE
  );
  const [isAddNewAddress, setIsAddNewAddress] = useState(false);

  const [page, setPage] = useState<number>(0);
  const [limit, setLimit] = useState<number>(5);

  const applyPagination = (
    tableData: TipoviZaPodatke[],
    page: number,
    limit: number
  ): TipoviZaPodatke[] => {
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
    dohvatiSveZakazaneTermine();
  }, []);

  useEffect(() => {
    if (zakazaniTermini) {
      setAddressPool(
        zakazaniTermini.length
          ? zakazaniTermini
          : EMPTY_ZAKAZIVANJE_TERMINA_STATE
      );
    }
  }, [zakazaniTermini]);

  return (
    <>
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
            color: `${theme.palette.getContrastText(theme.colors.primary.main)}`
          }
        }}
      >
        {NOVI_PREGLED_BUTTON_TEXT}
      </Button>

      <Card>
        <CardHeader title={'Lista zakazanih pregleda'} />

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
                        {tableData.nazivPacijenta
                          ? tableData.nazivPacijenta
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
                        {tableData.nazivSestre}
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
                        {tableData.zakazaniDatum.substring(0, 10)}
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
