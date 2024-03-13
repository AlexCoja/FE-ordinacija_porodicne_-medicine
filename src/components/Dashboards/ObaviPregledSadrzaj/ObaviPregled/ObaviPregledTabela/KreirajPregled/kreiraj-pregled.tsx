import { useEffect, useState } from 'react';
import { useRouter } from 'next/router';
import { Formik } from 'formik';
import { useMutation, useQuery } from '@apollo/client';

/* Hooks */
import { useSnackbar } from 'notistack';

/* Types */
import {
  DoktorTipovi,
  KreirajPregledTipovi,
  PacijentiTipovi,
  DijagnozaTipovi
} from './types';
import DOHVATI_LISTU_DOKTORA from '@/graphql/queries/dohvatiListuDoktora';
import DOHVATI_LISTU_PACIJENATA from '@/graphql/queries/dohvatiListuPacijenata';
import DOHVATI_LISTU_DIJAGNOZA from '@/graphql/queries/dohvatiListuDijagnoza';
import KREIRAJ_NOVI_PREGLED from '@/graphql/mutations/kreirajNoviPregled';

/* Constants  */
import {
  BANNER_SUCCESS_MESSAGE,
  CHOOSE_DIJAGNOZA_DROPDOWN_LABEL,
  CHOOSE_DOKTOR_DROPDOWN_LABEL,
  CHOOSE_PACIJENT_DROPDOWN_LABEL,
  DIJAGNOZA_PRAZNA,
  MAIN_TITLE,
  PRAZNA_LISTA,
  SUBMIT_BUTTON_PLACEHOLDER,
  SUBTITLE
} from './constants';

/*  Styles  */
import NewAppointmentStyles, {
  ButtonStyleOverride,
  DialogWrapperStyleOverride,
  MainTitleStyleOverride,
  SubtitleStyleOverride
} from './styles';
import { FormControl, InputLabel, Select, Slide } from '@mui/material';
import { route } from 'next/dist/server/router';

export const KreirajPregled = ({
  isOpen,
  setKreirajPregled
}: KreirajPregledTipovi) => {
  const { enqueueSnackbar } = useSnackbar();
  const router = useRouter();

  const { data: pacijentPodaci } = useQuery(DOHVATI_LISTU_PACIJENATA, {
    fetchPolicy: 'no-cache'
  });

  const { data: doktorPodaci } = useQuery(DOHVATI_LISTU_DOKTORA, {
    fetchPolicy: 'no-cache'
  });

  const { data: dijagnozaPodaci } = useQuery(DOHVATI_LISTU_DIJAGNOZA, {
    fetchPolicy: 'no-cache'
  });

  const [kreirajNoviPregled] = useMutation(KREIRAJ_NOVI_PREGLED, {
    onCompleted: () => {
      enqueueSnackbar(BANNER_SUCCESS_MESSAGE, {
        variant: 'success',
        anchorOrigin: {
          vertical: 'bottom',
          horizontal: 'right'
        },
        autoHideDuration: 3000,
        TransitionComponent: Slide
      });

      setOpen(false);
      router.push('/dashboard/obavljeni-pregledi');
    },
    onError: (error, mutationId) => {
      enqueueSnackbar(error.message, {
        variant: 'error',
        anchorOrigin: {
          vertical: 'bottom',
          horizontal: 'right'
        },
        autoHideDuration: 3000,
        TransitionComponent: Slide
      });
    }
  });

  const [open, setOpen] = useState(false);
  const [pacijenti, setPacijenti] = useState<PacijentiTipovi>([PRAZNA_LISTA]);
  const [doktori, setDoktori] = useState<DoktorTipovi[]>([PRAZNA_LISTA]);
  const [dijagnoze, setDijagnoze] = useState<DijagnozaTipovi>([
    DIJAGNOZA_PRAZNA
  ]);

  const [selectPacijent, setSelectedPacijent] = useState('');
  const [selectDoktor, setSelectedDoktor] = useState('');
  const [selectDijagnoza, setSelectedDijagnoza] = useState('');

  const handleOnModalClose = () => {
    setOpen(false);
    setKreirajPregled(false);
  };

  const handlePacijentChnage = (e) => {
    setSelectedPacijent(e.target.value);
  };

  const handleDoktorChnage = (e) => {
    setSelectedDoktor(e.target.value);
  };

  const handleDijagnozaChnage = (e) => {
    setSelectedDijagnoza(e.target.value);
  };

  useEffect(() => {
    if (isOpen) {
      setOpen(true);
    }
  }, [isOpen]);

  useEffect(() => {
    if (pacijentPodaci?.listaSvihPacijenata.length) {
      setPacijenti(pacijentPodaci?.listaSvihPacijenata);
    }
  }, [pacijentPodaci]);

  useEffect(() => {
    if (doktorPodaci?.listaSvihDoktora.length) {
      setDoktori(doktorPodaci?.listaSvihDoktora);
    }
  }, [doktorPodaci]);

  useEffect(() => {
    if (dijagnozaPodaci?.listaSvihDijagnoza.length) {
      setDijagnoze(dijagnozaPodaci?.listaSvihDijagnoza);
    }
  }, [dijagnozaPodaci]);

  return (
    <NewAppointmentStyles.DialogWrapper
      open={open}
      maxWidth="sm"
      fullWidth
      keepMounted
      onClose={handleOnModalClose}
    >
      <NewAppointmentStyles.DialogInnerWrapper sx={DialogWrapperStyleOverride}>
        <NewAppointmentStyles.MainTitleWrapper>
          <NewAppointmentStyles.MainTitle
            variant="h2"
            sx={MainTitleStyleOverride}
          >
            {MAIN_TITLE}
          </NewAppointmentStyles.MainTitle>
          <NewAppointmentStyles.Subtitle
            variant="h5"
            color="text.secondary"
            fontWeight="normal"
            sx={SubtitleStyleOverride}
          >
            {SUBTITLE}
          </NewAppointmentStyles.Subtitle>
        </NewAppointmentStyles.MainTitleWrapper>

        <Formik
          initialValues={{}}
          onSubmit={async (_values, { setSubmitting }) => {
            try {
              setSubmitting(true);
              kreirajNoviPregled({
                variables: {
                  pacijentId: selectPacijent,
                  doktorId: selectDoktor,
                  dijagnozaId: selectDijagnoza
                }
              });
            } catch (err) {
              setSubmitting(false);
            }
          }}
        >
          {({ handleSubmit }) => (
            <form noValidate onSubmit={handleSubmit}>
              <FormControl fullWidth variant="outlined" sx={{ mt: 2 }}>
                <InputLabel htmlFor="izaberi_doktora">
                  {CHOOSE_DOKTOR_DROPDOWN_LABEL}
                </InputLabel>
                <Select
                  native
                  label={CHOOSE_DOKTOR_DROPDOWN_LABEL}
                  inputProps={{
                    name: 'izaberi_doktora'
                  }}
                  onChange={handleDoktorChnage}
                >
                  <option aria-label="None" value="" />
                  {doktori.map((doktor: any) => {
                    return (
                      <option value={doktor.id} key={doktor.id}>
                        {`${doktor.ime} ${doktor.prezime}`}
                      </option>
                    );
                  })}
                </Select>
              </FormControl>

              <FormControl fullWidth variant="outlined" sx={{ mt: 2 }}>
                <InputLabel htmlFor="izaberi_pacijenta">
                  {CHOOSE_PACIJENT_DROPDOWN_LABEL}
                </InputLabel>
                <Select
                  native
                  label={CHOOSE_PACIJENT_DROPDOWN_LABEL}
                  inputProps={{
                    name: 'izaberi_pacijenta'
                  }}
                  onChange={handlePacijentChnage}
                >
                  <option aria-label="None" value="" />
                  {pacijenti.map((pacijent) => {
                    return (
                      <option value={pacijent.id} key={pacijent.id}>
                        {`${pacijent.ime} ${pacijent.prezime}`}
                      </option>
                    );
                  })}
                </Select>
              </FormControl>

              <FormControl fullWidth variant="outlined" sx={{ mt: 2 }}>
                <InputLabel htmlFor="izaberi_dijagnozu">
                  {CHOOSE_DIJAGNOZA_DROPDOWN_LABEL}
                </InputLabel>
                <Select
                  native
                  label={CHOOSE_PACIJENT_DROPDOWN_LABEL}
                  inputProps={{
                    name: 'izaberi_dijagnozu'
                  }}
                  onChange={handleDijagnozaChnage}
                >
                  <option aria-label="None" value="" />
                  {dijagnoze.map((dijagnoza) => {
                    return (
                      <option value={dijagnoza.id} key={dijagnoza.id}>
                        {dijagnoza.naziv_dijagnoze}
                      </option>
                    );
                  })}
                </Select>
              </FormControl>

              <NewAppointmentStyles.AddNewTransactionButton
                sx={ButtonStyleOverride}
                disabled={
                  selectDijagnoza === '' ||
                  selectDoktor === '' ||
                  selectPacijent === ''
                    ? true
                    : false
                }
                color="primary"
                type="submit"
                fullWidth
                size="large"
                variant="contained"
              >
                {SUBMIT_BUTTON_PLACEHOLDER}
              </NewAppointmentStyles.AddNewTransactionButton>
            </form>
          )}
        </Formik>
      </NewAppointmentStyles.DialogInnerWrapper>
    </NewAppointmentStyles.DialogWrapper>
  );
};
