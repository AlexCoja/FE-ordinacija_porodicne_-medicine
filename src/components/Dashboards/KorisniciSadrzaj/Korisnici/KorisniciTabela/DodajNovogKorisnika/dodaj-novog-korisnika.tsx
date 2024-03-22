import { useEffect, useState } from 'react';
import { Formik } from 'formik';
import * as Yup from 'yup';
import { useMutation, useQuery } from '@apollo/client';

/* Hooks */
import { useSnackbar } from 'notistack';

/* Types */
import { DodajNovogKorisnikaTipovi, UlogeTipovi } from './types';

/* Constants  */
import {
  BANNER_SUCCESS_MESSAGE,
  CHOOSE_ULOGA_DROPDOWN_LABEL,
  EMAIL_PLACEHOLDER,
  IME_PLACEHOLDER,
  LOZINKA_PLACEHOLDER,
  MAIN_TITLE,
  PRAZNA_LISTA,
  PREZIME_PLACEHOLDER,
  SUBMIT_BUTTON_PLACEHOLDER,
  SUBTITLE,
  VALIDACIJA_OBAVEZNO_POLJE
} from './constants';

/*  Styles  */
import NoviKorisnikStyles, {
  ButtonStyleOverride,
  DialogWrapperStyleOverride,
  MainTitleStyleOverride,
  SubtitleStyleOverride
} from './styles';
import {
  Box,
  Checkbox,
  FormControl,
  InputLabel,
  Select,
  Slide,
  Typography
} from '@mui/material';
import DOHVATI_LISTU_ULOGA from '@/graphql/queries/dohvatiListuUloga';
import KREIRAJ_NOVI_UNOS_KORISNIKA from '@/graphql/mutations/kreirajNoviUnosKorisnika';

export const DodajNovogKorisnika = ({
  isOpen,
  setIsNewUser
}: DodajNovogKorisnikaTipovi) => {
  const { enqueueSnackbar } = useSnackbar();

  const { data: ulogePodaci } = useQuery(DOHVATI_LISTU_ULOGA, {
    fetchPolicy: 'no-cache'
  });

  const [kreirajNovogKorisnika] = useMutation(KREIRAJ_NOVI_UNOS_KORISNIKA, {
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
  const [uloge, setUloge] = useState<UlogeTipovi[]>([PRAZNA_LISTA]);
  const [isUserActive, setIsUserActive] = useState(true);

  const [selectedUloga, setSelectedUloga] = useState<UlogeTipovi>(PRAZNA_LISTA);

  const handleOnModalClose = () => {
    setOpen(false);
    setIsNewUser(false);
  };

  const handleUlogaChange = (e) => {
    setSelectedUloga(e.target.value);
  };

  useEffect(() => {
    if (isOpen) {
      setOpen(true);
    }
  }, [isOpen]);

  useEffect(() => {
    if (ulogePodaci?.listaSvihUloga.length) {
      setUloge(ulogePodaci.listaSvihUloga);
    }
  }, [ulogePodaci]);

  return (
    <NoviKorisnikStyles.DialogWrapper
      open={open}
      maxWidth="sm"
      fullWidth
      keepMounted
      onClose={handleOnModalClose}
    >
      <NoviKorisnikStyles.DialogInnerWrapper sx={DialogWrapperStyleOverride}>
        <NoviKorisnikStyles.MainTitleWrapper>
          <NoviKorisnikStyles.MainTitle
            variant="h2"
            sx={MainTitleStyleOverride}
          >
            {MAIN_TITLE}
          </NoviKorisnikStyles.MainTitle>
          <NoviKorisnikStyles.Subtitle
            variant="h5"
            color="text.secondary"
            fontWeight="normal"
            sx={SubtitleStyleOverride}
          >
            {SUBTITLE}
          </NoviKorisnikStyles.Subtitle>
        </NoviKorisnikStyles.MainTitleWrapper>

        <Formik
          initialValues={{
            ime: '',
            prezime: '',
            email: '',
            lozinka: '',
            aktivan: true
          }}
          validationSchema={Yup.object().shape({
            ime: Yup.string().required(VALIDACIJA_OBAVEZNO_POLJE),
            prezime: Yup.string().required(VALIDACIJA_OBAVEZNO_POLJE),
            email: Yup.string()
              .email('Unesite ispravnu email adresu')
              .max(255)
              .required(VALIDACIJA_OBAVEZNO_POLJE),
            lozinka: Yup.string().max(255).required(VALIDACIJA_OBAVEZNO_POLJE),
            aktivan: Yup.bool().required(VALIDACIJA_OBAVEZNO_POLJE)
          })}
          onSubmit={async (_values, { setSubmitting }) => {
            try {
              setSubmitting(true);
              console.log(selectedUloga);
              kreirajNovogKorisnika({
                variables: {
                  ime: _values.ime,
                  prezime: _values.prezime,
                  email: _values.email,
                  lozinka: _values.lozinka,
                  ulogeId: selectedUloga,
                  akitvan: isUserActive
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
                <InputLabel htmlFor="izaberi_ulogu">
                  {CHOOSE_ULOGA_DROPDOWN_LABEL}
                </InputLabel>
                <Select
                  native
                  label={CHOOSE_ULOGA_DROPDOWN_LABEL}
                  inputProps={{
                    name: 'izaberi_ulogu'
                  }}
                  onChange={(e) => handleUlogaChange(e)}
                >
                  <option aria-label="None" value="" />
                  {uloge.map((uloga) => {
                    return (
                      <option value={uloga.id} key={uloga.id}>
                        {uloga.naziv}
                      </option>
                    );
                  })}
                </Select>
              </FormControl>

              <NoviKorisnikStyles.Input
                fullWidth
                label={IME_PLACEHOLDER}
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
              <NoviKorisnikStyles.Input
                fullWidth
                label={PREZIME_PLACEHOLDER}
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

              <NoviKorisnikStyles.Input
                fullWidth
                label={EMAIL_PLACEHOLDER}
                error={Boolean(touched.email && errors.email)}
                helperText={touched.email && errors.email}
                margin="normal"
                name="email"
                onBlur={handleBlur}
                onChange={handleChange}
                type="email"
                value={values.email}
                variant="outlined"
              />

              <NoviKorisnikStyles.Input
                fullWidth
                label={LOZINKA_PLACEHOLDER}
                error={Boolean(touched.lozinka && errors.lozinka)}
                helperText={touched.lozinka && errors.lozinka}
                margin="normal"
                name="lozinka"
                onBlur={handleBlur}
                onChange={handleChange}
                type="password"
                value={values.lozinka}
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
                  {'Da li je korisnik aktivan u sistemu?'}
                </Typography>
                <Checkbox
                  checked={isUserActive}
                  onChange={() => setIsUserActive(!isUserActive)}
                  color="success"
                />
              </Box>

              <NoviKorisnikStyles.AddNewUserButton
                sx={ButtonStyleOverride}
                disabled={
                  errors.ime ||
                  errors.prezime ||
                  errors.email ||
                  errors.lozinka ||
                  errors.aktivan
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
              </NoviKorisnikStyles.AddNewUserButton>
            </form>
          )}
        </Formik>
      </NoviKorisnikStyles.DialogInnerWrapper>
    </NoviKorisnikStyles.DialogWrapper>
  );
};
