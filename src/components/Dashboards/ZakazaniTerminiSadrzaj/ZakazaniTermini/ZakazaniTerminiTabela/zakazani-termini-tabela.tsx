import { useQuery } from '@apollo/client';
import { ChangeEvent, useEffect, useState } from 'react';

// Components //
import { DodajNoviTermin } from './DodajNoviTermin';
import PlusIcon from '@mui/icons-material/AddCircleOutlineTwoTone';
import DeleteTwoToneIcon from '@mui/icons-material/DeleteTwoTone';

// Types //
import { TipoviZaPodatke } from './DodajNoviTermin/zakazivaniTermin.types';

// Constants //
import {
  TABLE_HEADERS,
  NOVI_PREGLED_BUTTON_TEXT,
  EMPTY_ZAKAZIVANJE_TERMINA_STATE,
  PRAZNA_STATE_ZA_BRISANJE
} from './zakazani-termini-tabela.constants';
import DOHVATI_LISTU_ZAKAZANIH_PREGLEDA from '@/graphql/queries/dohvatiListuZakazanihPregleda';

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
import { IzbrisiTermin } from './IzbrisiTermin';

export const ZakazaniTerminiTabela = ({ korisnikInfo }: any) => {
  const theme = useTheme();

  const { data: zakazaniTermini } = useQuery(DOHVATI_LISTU_ZAKAZANIH_PREGLEDA, {
    variables: {
      listaSvihZakazanihPregledaDoktor2:
        korisnikInfo?.ulogaKorisnika === 'doktor' ? korisnikInfo.id : null
    },
    fetchPolicy: 'no-cache'
  });

  const [listaZakazanihTermina, setListuZakazanihTermina] = useState<
    TipoviZaPodatke[]
  >(EMPTY_ZAKAZIVANJE_TERMINA_STATE);

  const [isNewTermin, setIsNewTermin] = useState(false);
  const [izbrisanTermin, setIzbrisanTermin] = useState<TipoviZaPodatke>(
    PRAZNA_STATE_ZA_BRISANJE
  );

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

  const handleAddNewTermin = () => {
    setIsNewTermin(true);
  };

  const handledIzbrisanTermin = (id: string) => {
    setIzbrisanTermin({ id: id });
  };

  const paginatedTableData = applyPagination(
    listaZakazanihTermina,
    page,
    limit
  );

  useEffect(() => {
    if (zakazaniTermini?.listaSvihZakazanihPregleda.length) {
      setListuZakazanihTermina(zakazaniTermini.listaSvihZakazanihPregleda);
    }
  }, [zakazaniTermini]);

  return (
    <>
      {korisnikInfo?.ulogaKorisnika !== 'doktor' && (
        <Button
          onClick={handleAddNewTermin}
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
                        {tableData.Pacijent ? tableData.Pacijent : '-'}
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
                        {tableData.Doktor}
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
                        {tableData.Sestra}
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
                        {tableData?.datum_zakazivanja?.substring(0, 10)}
                      </Typography>
                    </TableCell>
                    {korisnikInfo?.ulogaKorisnika !== 'doktor' && (
                      <TableCell align="center">
                        <Tooltip title={'Izbrisi termin'} arrow>
                          <IconButton
                            sx={{
                              '&:hover': {
                                background: theme.colors.error.lighter
                              },
                              color: theme.palette.error.main
                            }}
                            color="inherit"
                            size="small"
                            onClick={() => handledIzbrisanTermin(tableData.id)}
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
            count={listaZakazanihTermina.length}
            onPageChange={handlePageChange}
            onRowsPerPageChange={handleLimitChange}
            page={page}
            rowsPerPage={limit}
            rowsPerPageOptions={[5, 10, 25, 30]}
          />
        </Box>
      </Card>

      {/* Invoke DodajNoviTermin modal */}
      {isNewTermin ? (
        <DodajNoviTermin isOpen={true} setIsNewTermin={setIsNewTermin} />
      ) : null}

      {/* Invoke BanUser modal */}
      {izbrisanTermin !== PRAZNA_STATE_ZA_BRISANJE ? (
        <IzbrisiTermin
          isOpen={true}
          id={izbrisanTermin.id}
          setIzbrisanTermin={setIzbrisanTermin}
        />
      ) : null}
    </>
  );
};
