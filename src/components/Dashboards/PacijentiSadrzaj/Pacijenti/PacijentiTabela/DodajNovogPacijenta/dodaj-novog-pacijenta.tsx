import { useEffect, useState } from 'react';
import { Formik } from 'formik';
import * as Yup from 'yup';
import { useMutation } from '@apollo/client';

/* Hooks */
import { useSnackbar } from 'notistack';

/* Types */
import { DodajNovogPacijentaTipovi } from './types';
import KREIRAJ_NOVI_UNOS_PACIJENTA from '@/graphql/mutations/kreirajNoviUnosPacijenta';

/* Constants  */
import {
  BANNER_SUCCESS_MESSAGE,
  BROJ_TELEFONA_PLACHEOLDER,
  DATUM_RODJENJA_PLACHEOLDER,
  IME_PLACHEOLDER,
  JMBG_PLACHEOLDER,
  MAIN_TITLE,
  PREZIME_PLACHEOLDER,
  SUBMIT_BUTTON_PLACEHOLDER,
  SUBTITLE,
  VALIDACIJA_PORUKA
} from './constants';

/*  Styles  */
import NewAppointmentStyles, {
  ButtonStyleOverride,
  DialogWrapperStyleOverride,
  MainTitleStyleOverride,
  SubtitleStyleOverride
} from './styles';
import { Box, Checkbox, Slide, Typography } from '@mui/material';

export const DodajNovogPacijenta = ({
  isOpen,
  setIsNoviPacijent
}: DodajNovogPacijentaTipovi) => {
  const { enqueueSnackbar } = useSnackbar();
  const [isActive, setIsActive] = useState(true);

  const [kreirajNovogPacijenta] = useMutation(KREIRAJ_NOVI_UNOS_PACIJENTA, {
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
    onError: (error) => {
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

  const handleOnModalClose = () => {
    setOpen(false);
    setIsNoviPacijent(false);
  };

  useEffect(() => {
    if (isOpen) {
      setOpen(true);
    }
  }, [isOpen]);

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
            ime: '',
            prezime: '',
            jmbg: '',
            datum_rodjenja: '',
            broj_telefona: ''
          }}
          validationSchema={Yup.object().shape({
            ime: Yup.string().required(VALIDACIJA_PORUKA),
            prezime: Yup.string().required(VALIDACIJA_PORUKA),
            jmbg: Yup.string().required(VALIDACIJA_PORUKA),
            datum_rodjenja: Yup.string().required(VALIDACIJA_PORUKA),
            broj_telefona: Yup.string().required(VALIDACIJA_PORUKA)
          })}
          onSubmit={async (_values, { setSubmitting }) => {
            try {
              setSubmitting(true);
              kreirajNovogPacijenta({
                variables: {
                  ime: _values.ime,
                  prezime: _values.prezime,
                  jmbg: _values.jmbg,
                  datumRodjenja: _values.datum_rodjenja,
                  brojTelefona: _values.broj_telefona,
                  aktivan: isActive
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
              <NewAppointmentStyles.Input
                fullWidth
                label={IME_PLACHEOLDER}
                error={Boolean(touched.ime && errors.ime)}
                helperText={touched.ime && errors.ime}
                margin="normal"
                name="ime"
                onBlur={handleBlur}
                onChange={handleChange}
                type="text"
                value={values.ime}
                variant="outlined"
              />

              <NewAppointmentStyles.Input
                fullWidth
                label={PREZIME_PLACHEOLDER}
                error={Boolean(touched.prezime && errors.prezime)}
                helperText={touched.prezime && errors.prezime}
                margin="normal"
                name="prezime"
                onBlur={handleBlur}
                onChange={handleChange}
                type="text"
                value={values.prezime}
                variant="outlined"
              />

              <NewAppointmentStyles.Input
                fullWidth
                label={JMBG_PLACHEOLDER}
                error={Boolean(touched.jmbg && errors.jmbg)}
                helperText={touched.jmbg && errors.jmbg}
                margin="normal"
                name="jmbg"
                onBlur={handleBlur}
                onChange={handleChange}
                type="text"
                value={values.jmbg}
                variant="outlined"
              />

              <NewAppointmentStyles.Input
                fullWidth
                label={DATUM_RODJENJA_PLACHEOLDER}
                error={Boolean(touched.datum_rodjenja && errors.datum_rodjenja)}
                helperText={touched.datum_rodjenja && errors.datum_rodjenja}
                margin="normal"
                name="datum_rodjenja"
                onBlur={handleBlur}
                onChange={handleChange}
                type="text"
                value={values.datum_rodjenja}
                variant="outlined"
              />

              <NewAppointmentStyles.Input
                fullWidth
                label={BROJ_TELEFONA_PLACHEOLDER}
                error={Boolean(touched.broj_telefona && errors.broj_telefona)}
                helperText={touched.broj_telefona && errors.broj_telefona}
                margin="normal"
                name="broj_telefona"
                onBlur={handleBlur}
                onChange={handleChange}
                type="text"
                value={values.broj_telefona}
                variant="outlined"
              />

              <Box
                display="flex"
                sx={{
                  mb: { xs: 2, sm: 0 }
                }}
                alignItems="center"
              >
                <Typography variant="h5">
                  {'Da li je aktivan korisnik?'}
                </Typography>
                <Checkbox
                  checked={isActive}
                  onChange={() => setIsActive(!isActive)}
                  color="success"
                />
              </Box>

              <NewAppointmentStyles.AddNewTransactionButton
                sx={ButtonStyleOverride}
                disabled={
                  errors.ime ||
                  errors.prezime ||
                  errors.jmbg ||
                  errors.datum_rodjenja ||
                  errors.broj_telefona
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
