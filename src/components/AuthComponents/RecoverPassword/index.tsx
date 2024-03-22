import { ReactElement } from 'react';
import { useState, forwardRef, Ref } from 'react';
import * as Yup from 'yup';
import { Formik } from 'formik';
import Head from 'next/head';
import { useMutation } from '@apollo/client';
import { useSnackbar } from 'notistack';
import { useRouter } from 'next/router';

import { Slide } from '@mui/material';

// Components //
import { TransitionProps } from '@mui/material/transitions';

// Constants //
import {
  DIALOG_BUTTON_TEXT,
  DIALOG_MAIN_TITLE,
  EMAIL_FIELD_REQUIRED_MESSAGE,
  EMAIL_FIELD_VALIDATION_MESSAGE,
  EMAIL_PLACEHOLDER,
  FOOTER_TEXT_1,
  FOOTER_TEXT_2,
  HEADER_TITLE,
  MAIN_TITLE,
  RECOVERY_BUTTON_PLACEHOLDER,
  SUBTITLE
} from './recoverPassword.constants';

// Assets //
import CheckTwoToneIcon from '@mui/icons-material/CheckTwoTone';

// Utility //
import { useRefMounted } from 'src/hooks/useRefMounted';

// Styles //
import RecoverPasswordStyles, {
  ButtonStyleOverride,
  DialogButtonStyleOverride,
  DialogMainTitleStyleOverride,
  DialogWrapperStyleOverride,
  FormWrapperStyleOverride,
  MainTitleStyleOverride,
  SubtitleStyleOverride
} from './recoverPassword.styles';
import ZAHTIJEV_ZA_PROMJENU_LOZINKE from '@/graphql/mutations/zahtijevZaPromjenuLozinke';

const Transition = forwardRef(function Transition(
  props: TransitionProps & { children: ReactElement<any, any> },
  ref: Ref<unknown>
) {
  return <Slide direction="down" ref={ref} {...props} />;
});

function RecoverPassword() {
  const isMountedRef = useRefMounted();
  const { enqueueSnackbar } = useSnackbar();
  const router = useRouter();

  const [openDialog, setOpenDialog] = useState(false);

  const [posaljiZahtijevZaOporavakLozinke] = useMutation(
    ZAHTIJEV_ZA_PROMJENU_LOZINKE,
    {
      onCompleted: async ({ zahtijevZaPromjenuLozinke }) => {
        if (zahtijevZaPromjenuLozinke) {
          localStorage.setItem(
            'korisnikInfo',
            JSON.stringify(zahtijevZaPromjenuLozinke)
          );

          setOpenDialog(true);
        }
      },
      onError: () => {
        enqueueSnackbar(
          'Korisnik sa navedenom email adresom ne postoji u bazi podataka. Molimo pokušajte ponovo ili kontaktirajte administratora.',
          {
            variant: 'error',
            anchorOrigin: {
              vertical: 'bottom',
              horizontal: 'right'
            },
            autoHideDuration: 6000,
            TransitionComponent: Slide
          }
        );
      }
    }
  );

  const handleCloseDialog = () => {
    setOpenDialog(false);
    router.push('/auth/promjena-lozinke');
  };

  return (
    <>
      <Head>
        <title>{HEADER_TITLE}</title>
      </Head>

      <RecoverPasswordStyles.MainContent>
        <RecoverPasswordStyles.MainWrapper maxWidth="sm">
          <RecoverPasswordStyles.FormWrapper sx={FormWrapperStyleOverride}>
            <RecoverPasswordStyles.MainTitleWrapper>
              <RecoverPasswordStyles.MainTitle
                variant="h2"
                sx={MainTitleStyleOverride}
              >
                {MAIN_TITLE}
              </RecoverPasswordStyles.MainTitle>
              <RecoverPasswordStyles.Subtitle
                variant="h5"
                color="text.secondary"
                fontWeight="normal"
                sx={SubtitleStyleOverride}
              >
                {SUBTITLE}
              </RecoverPasswordStyles.Subtitle>
            </RecoverPasswordStyles.MainTitleWrapper>

            <Formik
              initialValues={{
                email: '',
                submit: null
              }}
              validationSchema={Yup.object().shape({
                email: Yup.string()
                  .email(EMAIL_FIELD_VALIDATION_MESSAGE)
                  .max(255)
                  .required(EMAIL_FIELD_REQUIRED_MESSAGE)
              })}
              onSubmit={async (
                _values,
                { setErrors, setStatus, setSubmitting }
              ) => {
                try {
                  setSubmitting(true);
                  posaljiZahtijevZaOporavakLozinke({
                    variables: { email: _values.email }
                  });

                  if (isMountedRef()) {
                    setStatus({ success: true });
                    setSubmitting(false);
                  }
                } catch (err) {
                  if (isMountedRef()) {
                    setStatus({ success: false });
                    setErrors({ submit: err.message });
                    setSubmitting(false);
                  }
                }
              }}
            >
              {({
                errors,
                handleBlur,
                handleChange,
                handleSubmit,
                touched,
                values
              }) => (
                <form noValidate onSubmit={handleSubmit}>
                  <RecoverPasswordStyles.EmailInput
                    error={Boolean(touched.email && errors.email)}
                    fullWidth
                    helperText={touched.email && errors.email}
                    label={EMAIL_PLACEHOLDER}
                    margin="normal"
                    name="email"
                    onBlur={handleBlur}
                    onChange={handleChange}
                    type="email"
                    value={values.email}
                    variant="outlined"
                  />

                  <RecoverPasswordStyles.RecoveryButton
                    sx={ButtonStyleOverride}
                    color="primary"
                    disabled={Boolean(touched.email && errors.email)}
                    type="submit"
                    fullWidth
                    size="large"
                    variant="contained"
                  >
                    {RECOVERY_BUTTON_PLACEHOLDER}
                  </RecoverPasswordStyles.RecoveryButton>
                </form>
              )}
            </Formik>
          </RecoverPasswordStyles.FormWrapper>
          <RecoverPasswordStyles.FooterWrapper mt={3} textAlign="center">
            <RecoverPasswordStyles.FooterText1
              variant="subtitle2"
              color="text.secondary"
              fontWeight="500"
              mr={1}
            >
              {FOOTER_TEXT_1}
            </RecoverPasswordStyles.FooterText1>
            <RecoverPasswordStyles.FooterLink href={'/'}>
              <b>{FOOTER_TEXT_2}</b>
            </RecoverPasswordStyles.FooterLink>
          </RecoverPasswordStyles.FooterWrapper>
        </RecoverPasswordStyles.MainWrapper>
      </RecoverPasswordStyles.MainContent>

      <RecoverPasswordStyles.DialogWrapper
        open={openDialog}
        maxWidth="sm"
        fullWidth
        TransitionComponent={Transition}
        keepMounted
        onClose={handleCloseDialog}
      >
        <RecoverPasswordStyles.DialogInnerWrapper
          sx={DialogWrapperStyleOverride}
        >
          <RecoverPasswordStyles.AvatarSuccess>
            <CheckTwoToneIcon />
          </RecoverPasswordStyles.AvatarSuccess>

          <RecoverPasswordStyles.DialogMainTitle
            align="center"
            sx={DialogMainTitleStyleOverride}
            variant="h3"
          >
            {DIALOG_MAIN_TITLE}
          </RecoverPasswordStyles.DialogMainTitle>

          <RecoverPasswordStyles.DialogButton
            fullWidth
            size="large"
            variant="contained"
            onClick={handleCloseDialog}
            sx={DialogButtonStyleOverride}
          >
            {DIALOG_BUTTON_TEXT}
          </RecoverPasswordStyles.DialogButton>
        </RecoverPasswordStyles.DialogInnerWrapper>
      </RecoverPasswordStyles.DialogWrapper>
    </>
  );
}

export default RecoverPassword;
