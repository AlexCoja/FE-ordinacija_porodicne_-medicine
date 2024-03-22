import { useQuery } from '@apollo/client';
import { ChangeEvent, useEffect, useState } from 'react';

// Components //
import { DodajNovogKorisnika } from './DodajNovogKorisnika';
import PlusIcon from '@mui/icons-material/AddCircleOutlineTwoTone';
import DeleteTwoToneIcon from '@mui/icons-material/DeleteTwoTone';
import CloseIcon from '@mui/icons-material/Close';
import CheckIcon from '@mui/icons-material/Check';

// Constants //
import {
  TABLE_HEADERS,
  EMPTY_ZAKAZIVANJE_TERMINA_STATE,
  PRAZNA_STATE_ZA_BRISANJE,
  NOVI_KORISNIK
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
import { IzbrisiKorisnika } from './izbrisiKorisnika';
import DOHVATI_LISTU_KORISNIKA from '@/graphql/queries/dohvatiListuKorisnika';
import { KorisniciTipovi } from './DodajNovogKorisnika/types';

export const KorisniciTabela = ({ korisnikInfo }: any) => {
  const theme = useTheme();

  const { data: dohvatiKorisnike } = useQuery(DOHVATI_LISTU_KORISNIKA, {
    fetchPolicy: 'no-cache'
  });

  const [listaKorisnika, setListaKorisnika] = useState<KorisniciTipovi[]>(
    EMPTY_ZAKAZIVANJE_TERMINA_STATE
  );

  const [isNewUser, setIsNewUser] = useState(false);
  const [izbrisiKorisnika, setIzbrisiKorisnika] = useState<KorisniciTipovi>(
    PRAZNA_STATE_ZA_BRISANJE
  );

  const [page, setPage] = useState<number>(0);
  const [limit, setLimit] = useState<number>(5);

  const applyPagination = (
    tableData: KorisniciTipovi[],
    page: number,
    limit: number
  ): KorisniciTipovi[] => {
    return tableData.slice(page * limit, page * limit + limit);
  };

  const handlePageChange = (_event: any, newPage: number): void => {
    setPage(newPage);
  };

  const handleLimitChange = (event: ChangeEvent<HTMLInputElement>): void => {
    setLimit(parseInt(event.target.value));
  };

  const hadneAddNewUser = () => {
    setIsNewUser(true);
  };

  const handleIzbirisanKorisnik = (id: string) => {
    setIzbrisiKorisnika({ id: id });
  };

  const paginatedTableData = applyPagination(listaKorisnika, page, limit);

  useEffect(() => {
    if (dohvatiKorisnike?.listaSvihKorisnika.length) {
      setListaKorisnika(dohvatiKorisnike?.listaSvihKorisnika);
    }
  }, [dohvatiKorisnike]);

  return (
    <>
      {korisnikInfo.ulogaKorisnika !== 'doktor' && (
        <Button
          onClick={hadneAddNewUser}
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
          {NOVI_KORISNIK}
        </Button>
      )}

      <Card>
        <CardHeader title={'Lista svih korisnika u sistemu'} />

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
                        {tableData.ime ? tableData.ime : '-'}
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
                        {tableData.prezime ? tableData.prezime : '-'}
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
                        {tableData.email ? tableData.email : '-'}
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
                        {tableData.ulogaKorisnika
                          ? tableData.ulogaKorisnika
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
                        {tableData.aktivan ? (
                          <CheckIcon color="success" />
                        ) : (
                          <CloseIcon color="error" />
                        )}
                      </Typography>
                    </TableCell>
                    <TableCell align="center">
                      <Tooltip title={'Izbrisi korisnika'} arrow>
                        <IconButton
                          sx={{
                            '&:hover': {
                              background: theme.colors.error.lighter
                            },
                            color: theme.palette.error.main
                          }}
                          color="inherit"
                          size="small"
                          onClick={() => handleIzbirisanKorisnik(tableData.id)}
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
            count={listaKorisnika.length}
            onPageChange={handlePageChange}
            onRowsPerPageChange={handleLimitChange}
            page={page}
            rowsPerPage={limit}
            rowsPerPageOptions={[5, 10, 25, 30]}
          />
        </Box>
      </Card>

      {/* Invoke DodajNoviTermin modal */}
      {isNewUser ? (
        <DodajNovogKorisnika isOpen={true} setIsNewUser={setIsNewUser} />
      ) : null}

      {/* Invoke BanUser modal */}
      {izbrisiKorisnika !== PRAZNA_STATE_ZA_BRISANJE ? (
        <IzbrisiKorisnika
          isOpen={true}
          id={izbrisiKorisnika.id}
          setIzbrisiKorisnika={setIzbrisiKorisnika}
        />
      ) : null}
    </>
  );
};
