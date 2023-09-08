import { ChangeEvent, useEffect, useState } from 'react';

// Hooks //
import { useDohvatiSvePregledeHook } from './hook';

// Components //
import DeleteTwoToneIcon from '@mui/icons-material/DeleteTwoTone';
import { BrisiPregled } from './BrisiPregled';

// Types //
import { PreglediTypes } from './hook/types';

// Constants //
import {
  TABLE_HEADERS,
  PRAZNA_STATE_ZA_BRISANJE,
  PRAZAN_NIZ_PREGLED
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

export const ObavljeniPreglediTabela = () => {
  const [dohvatiSvePreglede, { data: obavljeniPregledi }] =
    useDohvatiSvePregledeHook();
  const theme = useTheme();

  const [listaPregleda, setListaPregleda] =
    useState<PreglediTypes[]>(PRAZAN_NIZ_PREGLED);
  const [brisiPregled, setBrisiPregled] = useState<PreglediTypes>(
    PRAZNA_STATE_ZA_BRISANJE
  );

  const [page, setPage] = useState<number>(0);
  const [limit, setLimit] = useState<number>(5);

  const applyPagination = (
    tableData: PreglediTypes[],
    page: number,
    limit: number
  ): PreglediTypes[] => {
    return tableData.slice(page * limit, page * limit + limit);
  };

  const handlePageChange = (_event: any, newPage: number): void => {
    setPage(newPage);
  };

  const handleLimitChange = (event: ChangeEvent<HTMLInputElement>): void => {
    setLimit(parseInt(event.target.value));
  };

  const handleBrisiPregled = (id: string) => {
    setBrisiPregled({ id: id });
  };

  const paginatedTableData = applyPagination(listaPregleda, page, limit);

  useEffect(() => {
    dohvatiSvePreglede();
  }, []);

  useEffect(() => {
    if (obavljeniPregledi) {
      setListaPregleda(obavljeniPregledi);
    }
  }, [obavljeniPregledi]);

  return (
    <>
      <Card>
        <CardHeader title={'Lista obavljenih pregleda'} />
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
                        {tableData.nazivDoktora ? tableData.nazivDoktora : '-'}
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
                        {tableData.nazivDijagnoze
                          ? tableData.nazivDijagnoze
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
                        {tableData.createdAt.substring(0, 10)}
                      </Typography>
                    </TableCell>
                    <TableCell align="center">
                      <Tooltip title={'Izbrisi pregled'} arrow>
                        <IconButton
                          sx={{
                            '&:hover': {
                              background: theme.colors.error.lighter
                            },
                            color: theme.palette.error.main
                          }}
                          color="inherit"
                          size="small"
                          onClick={() => handleBrisiPregled(tableData.id)}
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
            count={listaPregleda.length}
            onPageChange={handlePageChange}
            onRowsPerPageChange={handleLimitChange}
            page={page}
            rowsPerPage={limit}
            rowsPerPageOptions={[5, 10, 25, 30]}
          />
        </Box>
      </Card>

      {/* Invoke BanUser modal */}
      {brisiPregled !== PRAZNA_STATE_ZA_BRISANJE ? (
        <BrisiPregled
          isOpen={true}
          id={brisiPregled.id}
          setBrisiPregled={setBrisiPregled}
        />
      ) : null}
    </>
  );
};
