import { useEffect, useState } from 'react';
import { Formik } from 'formik';
import * as Yup from 'yup';
import { useMutation, useQuery } from '@apollo/client';

/* Hooks */
import { useSnackbar } from 'notistack';

/* Types */
import { DodajNoviTerminTipovi, PacijentiTipovi, SestreTipovi } from './types';
import DOHVATI_LISTU_SESTARA from '@/graphql/queries/dohvatiListuSestara';
import DOHVATI_LISTU_PACIJENATA from '@/graphql/queries/dohvatiListuPacijenata';
import KREIRAJ_NOVI_TERMIN from '@/graphql/mutations/kreirajNoviTermin';

/* Constants  */
import {
  BANNER_SUCCESS_MESSAGE,
  CHOOSE_PACIJENT_DROPDOWN_LABEL,
  CHOOSE_SESTRA_DROPDOWN_LABEL,
  DATUM_ZAKAZIVANJA_VALIDACIJA,
  INPUT_PLACEHOLDER,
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

export const DodajNoviTermin = ({
  isOpen,
  setIsNewTermin
}: DodajNoviTerminTipovi) => {
  const { enqueueSnackbar } = useSnackbar();

  const { data: pacijentPodaci } = useQuery(DOHVATI_LISTU_PACIJENATA, {
    fetchPolicy: 'no-cache'
  });

  const { data: sestraPodaci } = useQuery(DOHVATI_LISTU_SESTARA, {
    fetchPolicy: 'no-cache'
  });

  const [zakzaiNoviTermin] = useMutation(KREIRAJ_NOVI_TERMIN, {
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
      setTimeout(() => {
        window.location.reload();
      }, 800);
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
  const [sestre, setSestre] = useState<SestreTipovi>([PRAZNA_LISTA]);

  const [selectPacijent, setSelectedPacijent] = useState('');
  const [selectSestra, setSelectedSestra] = useState('');

  const handleOnModalClose = () => {
    setOpen(false);
    setIsNewTermin(false);
  };

  const handlePacijentChnage = (e) => {
    setSelectedPacijent(e.target.value);
  };

  const handleSestraChnage = (e) => {
    setSelectedSestra(e.target.value);
  };

  useEffect(() => {
    if (isOpen) {
      setOpen(true);
    }
  }, [isOpen]);

  useEffect(() => {
    if (pacijentPodaci?.listaSvihPacijenata.length) {
      setPacijenti(pacijentPodaci.listaSvihPacijenata);
    }
  }, [pacijentPodaci]);

  useEffect(() => {
    if (sestraPodaci?.listaSvihSestara.length) {
      setSestre(sestraPodaci.listaSvihSestara);
    }
  }, [sestraPodaci]);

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
          initialValues={{
            datum: ''
          }}
          validationSchema={Yup.object().shape({
            datum: Yup.string().required(DATUM_ZAKAZIVANJA_VALIDACIJA)
          })}
          onSubmit={async (_values, { setErrors, setSubmitting }) => {
            try {
              setSubmitting(true);
              zakzaiNoviTermin({
                variables: {
                  pacijentId: selectPacijent,
                  sestraId: selectSestra,
                  datumZakazivanja: _values.datum
                }
              });
            } catch (err) {
              setSubmitting(false);
            }
          }}
        >
          {({
            handleBlur,
            handleChange,
            handleSubmit,
            values,
            touched,
            errors
          }) => (
            <form noValidate onSubmit={handleSubmit}>
              <FormControl fullWidth variant="outlined" sx={{ mt: 2 }}>
                <InputLabel htmlFor="izaberi_sestru">
                  {CHOOSE_SESTRA_DROPDOWN_LABEL}
                </InputLabel>
                <Select
                  native
                  label={CHOOSE_SESTRA_DROPDOWN_LABEL}
                  inputProps={{
                    name: 'izaberi_sestru'
                  }}
                  onChange={handleSestraChnage}
                >
                  <option aria-label="None" value="" />
                  {sestre.map((sestra) => {
                    return (
                      <option value={sestra.id} key={sestra.id}>
                        {`${sestra.ime} ${sestra.prezime}`}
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

              <NewAppointmentStyles.Input
                fullWidth
                label={INPUT_PLACEHOLDER}
                error={Boolean(touched.datum && errors.datum)}
                helperText={touched.datum && errors.datum}
                margin="normal"
                name="datum"
                onBlur={handleBlur}
                onChange={handleChange}
                type="text"
                value={values.datum}
                variant="outlined"
              />

              <NewAppointmentStyles.AddNewTransactionButton
                sx={ButtonStyleOverride}
                disabled={errors.datum ? true : false}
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
