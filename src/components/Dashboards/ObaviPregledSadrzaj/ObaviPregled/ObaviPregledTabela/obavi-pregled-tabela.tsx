import { ChangeEvent, useEffect, useState } from 'react';
import moment from 'moment';
import { useQuery } from '@apollo/client';

// Components //
import { DodajNovuDijagnozu } from './DodajNovuDijagnozu';
import PlusIcon from '@mui/icons-material/AddCircleOutlineTwoTone';
import DeleteTwoToneIcon from '@mui/icons-material/DeleteTwoTone';
import { KreirajPregled } from './KreirajPregled';
import { BrisiDijagnozu } from './BrisiDijagnozu';

/* Types */
import { DijagnozaTipovi } from './types';
import DOHVATI_LISTU_DIJAGNOZA from '@/graphql/queries/dohvatiListuDijagnoza';

// Constants //
import {
  TABLE_HEADERS,
  DIJAFNOZA_BUTTON_TEXT,
  PREGLED_BUTTON_TEXT,
  DIJAGNOZA_PRAZAN_STATE,
  DIJAGNOZA_PRAZAN_STATE_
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

export const ObaviPregledTabela = () => {
  const theme = useTheme();

  const { data: dijagnozaPodaci } = useQuery(DOHVATI_LISTU_DIJAGNOZA, {
    fetchPolicy: 'no-cache'
  });

  const [dijagnoze, setDijagnoze] = useState<DijagnozaTipovi[]>(
    DIJAGNOZA_PRAZAN_STATE
  );
  const [isNovaDijagnoza, setIsNovaDijagnoza] = useState(false);
  const [isKreirajPregled, setKreirajPregled] = useState(false);
  const [brisiDijagnozu, setBrisiDijagnozu] = useState<DijagnozaTipovi>(
    DIJAGNOZA_PRAZAN_STATE_
  );
  const [page, setPage] = useState<number>(0);
  const [limit, setLimit] = useState<number>(5);

  const applyPagination = (
    tableData: DijagnozaTipovi[],
    page: number,
    limit: number
  ): DijagnozaTipovi[] => {
    return tableData.slice(page * limit, page * limit + limit);
  };

  const handlePageChange = (_event: any, newPage: number): void => {
    setPage(newPage);
  };

  const handleLimitChange = (event: ChangeEvent<HTMLInputElement>): void => {
    setLimit(parseInt(event.target.value));
  };

  const handleNovaDijagnoza = () => {
    setIsNovaDijagnoza(true);
  };

  const handleKreirajPregled = () => {
    setKreirajPregled(true);
  };

  const handledBrisiDijagnozu = (id: string) => {
    setBrisiDijagnozu({ id: id });
  };

  const paginatedTableData = applyPagination(dijagnoze, page, limit);

  useEffect(() => {
    if (dijagnozaPodaci?.listaSvihDijagnoza.length) {
      setDijagnoze(dijagnozaPodaci?.listaSvihDijagnoza);
    }
  }, [dijagnozaPodaci]);

  return (
    <>
      <Button
        onClick={handleNovaDijagnoza}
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
        onClick={handleKreirajPregled}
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
        {PREGLED_BUTTON_TEXT}
      </Button>
      <Card>
        <CardHeader title={'Lista dostupnih dijagnoza'} />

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
                console.log(
                  '🚀 ~ {paginatedTableData.map ~ tableData:',
                  tableData.createdAt
                );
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
                        {tableData.naziv_dijagnoze
                          ? tableData.naziv_dijagnoze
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
                              'MMMM, D YYYY, h:mm:ss a'
                            )
                          : 'Unknown Date'}
                      </Typography>
                    </TableCell>
                    <TableCell align="center">
                      <Tooltip title={'Izbrisi dijagnozu'} arrow>
                        <IconButton
                          sx={{
                            '&:hover': {
                              background: theme.colors.error.lighter
                            },
                            color: theme.palette.error.main
                          }}
                          color="inherit"
                          size="small"
                          onClick={() => handledBrisiDijagnozu(tableData.id)}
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
            count={dijagnoze.length}
            onPageChange={handlePageChange}
            onRowsPerPageChange={handleLimitChange}
            page={page}
            rowsPerPage={limit}
            rowsPerPageOptions={[5, 10, 25, 30]}
          />
        </Box>
      </Card>

      {/* Invoke DodajNoviTermin modal */}
      {isNovaDijagnoza ? (
        <DodajNovuDijagnozu
          isOpen={true}
          setIsNovaDijagnoza={setIsNovaDijagnoza}
        />
      ) : null}

      {/* Invoke KreirajPregled modal */}
      {isKreirajPregled ? (
        <KreirajPregled isOpen={true} setKreirajPregled={setKreirajPregled} />
      ) : null}

      {/* Invoke BrisiDijagnozu modal */}
      {brisiDijagnozu !== DIJAGNOZA_PRAZAN_STATE_ ? (
        <BrisiDijagnozu
          isOpen={true}
          id={brisiDijagnozu.id}
          setBrisiDijagnozu={setBrisiDijagnozu}
        />
      ) : null}
    </>
  );
};
