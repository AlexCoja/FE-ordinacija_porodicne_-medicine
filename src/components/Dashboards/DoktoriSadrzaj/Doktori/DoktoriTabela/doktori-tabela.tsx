import { useQuery } from '@apollo/client';
import { ChangeEvent, useEffect, useState } from 'react';
import moment from 'moment';

// Components //
import { DodajNovogDoktora } from './DodajNovogDoktora';
import PlusIcon from '@mui/icons-material/AddCircleOutlineTwoTone';
import DeleteTwoToneIcon from '@mui/icons-material/DeleteTwoTone';
import { BrisiDoktora } from './BrisiDoktora';
import CloseIcon from '@mui/icons-material/Close';
import CheckIcon from '@mui/icons-material/Check';

// Types //
import { DoktorTipovi } from '@/components/Dashboards/ObaviPregledSadrzaj/ObaviPregled/ObaviPregledTabela/KreirajPregled/types';
import DOHVATI_LISTU_DOKTORA from '@/graphql/queries/dohvatiListuDoktora';

// Constants //
import {
  TABLE_HEADERS,
  NOVI_PREGLED_BUTTON_TEXT,
  PRAZNA_LISTA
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

export const DoktoriTabela = () => {
  const getData = localStorage.getItem('korisnikInfo');
  const korisnikInfo = getData ? JSON.parse(getData) : null;

  const { data: doktorPodaci } = useQuery(DOHVATI_LISTU_DOKTORA, {
    fetchPolicy: 'no-cache'
  });

  const theme = useTheme();

  const [listaDoktora, setListaDoktora] =
    useState<DoktorTipovi[]>(PRAZNA_LISTA);

  const [isNoviDr, setIsNoviDr] = useState(false);
  const [brisiDoktora, setBrisiDoktora] = useState<DoktorTipovi['id']>('');

  const [page, setPage] = useState<number>(0);
  const [limit, setLimit] = useState<number>(5);

  const applyPagination = (
    tableData: DoktorTipovi[],
    page: number,
    limit: number
  ): DoktorTipovi[] => {
    return tableData.slice(page * limit, page * limit + limit);
  };

  const handlePageChange = (_event: any, newPage: number): void => {
    setPage(newPage);
  };

  const handleLimitChange = (event: ChangeEvent<HTMLInputElement>): void => {
    setLimit(parseInt(event.target.value));
  };

  const handleNoviDr = () => {
    setIsNoviDr(true);
  };

  const hadndleIzbrisiDoktora = (id: string) => {
    setBrisiDoktora(id);
  };

  const paginatedTableData = applyPagination(listaDoktora, page, limit);

  useEffect(() => {
    if (doktorPodaci?.listaSvihDoktora.length) {
      setListaDoktora(doktorPodaci.listaSvihDoktora);
    }
  }, [doktorPodaci]);

  return (
    <>
      {korisnikInfo.ulogaKorisnika === 'superadmin' && (
        <Button
          onClick={handleNoviDr}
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
          {NOVI_PREGLED_BUTTON_TEXT}
        </Button>
      )}

      <Card>
        <CardHeader title={'Lista dostupnih doktora'} />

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
                        {tableData.jmbg ? tableData.jmbg : '-'}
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
                        {tableData.datum_rodjenja
                          ? tableData.datum_rodjenja.substring(0, 10)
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
                        {tableData.broj_telefona
                          ? tableData.broj_telefona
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
                        {/* @ts-ignore */}
                        {moment(tableData.createdAt / 1).format(
                          'MMMM, d YYYY, h:mm a'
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
                        {tableData.aktivan ? (
                          <CheckIcon color="success" />
                        ) : (
                          <CloseIcon color="error" />
                        )}
                      </Typography>
                    </TableCell>
                    {korisnikInfo.ulogaKorisnika === 'superadmin' && (
                      <TableCell align="center">
                        <Tooltip title={'Izbrisi doktora'} arrow>
                          <IconButton
                            sx={{
                              '&:hover': {
                                background: theme.colors.error.lighter
                              },
                              color: theme.palette.error.main
                            }}
                            color="inherit"
                            size="small"
                            onClick={() => hadndleIzbrisiDoktora(tableData.id)}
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
            count={listaDoktora.length}
            onPageChange={handlePageChange}
            onRowsPerPageChange={handleLimitChange}
            page={page}
            rowsPerPage={limit}
            rowsPerPageOptions={[5, 10, 25, 30]}
          />
        </Box>
      </Card>

      {/* Invoke DodajNoviTermin modal */}
      {isNoviDr ? (
        <DodajNovogDoktora isOpen={true} setIsNoviDr={setIsNoviDr} />
      ) : null}

      {brisiDoktora !== '' ? (
        <BrisiDoktora
          isOpen={true}
          id={brisiDoktora}
          setBrisiDoktora={setBrisiDoktora}
        />
      ) : null}
    </>
  );
};
