import type { ReactElement } from 'react';
import { useState, forwardRef, Ref, useEffect } from 'react';

import * as Yup from 'yup';
import { Formik } from 'formik';
import Head from 'next/head';
import { useSnackbar } from 'notistack';
import { useMutation } from '@apollo/client';
import { useRouter } from 'next/router';

import { Box, Button, Container, Slide, Typography } from '@mui/material';

// Components //
import { TransitionProps } from '@mui/material/transitions';

// Constants //
import { PASSWORD_MATCHES_REQUIREMENT_ERROR_MESSAGE } from '../AuthComponents.constants';
import {
  DIALOG_BUTTON_TEXT,
  DIALOG_MAIN_TITLE,
  PASSWORD_FIELD_VALIDATION_MESSAGE,
  PASSWORD_PLACEHOLDER,
  HEADER_TITLE,
  MAIN_TITLE,
  RECOVERY_BUTTON_PLACEHOLDER,
  SUBTITLE,
  PASSWORD_CONFIRM_FIELD_VALIDATION_MESSAGE,
  PASSWORD_CONFIRM_FIELD_VALIDATION_MESSAGE1,
  CONFIRM_PASSWORD_PLACEHOLDER,
  OLD_PASSWORD_PLACEHOLDER
} from './changePassword.constants';
import PROMJENA_LOZINKE from '@/graphql/mutations/promijenaLozinke';

// Assets //
import CheckTwoToneIcon from '@mui/icons-material/CheckTwoTone';

// Utility //
import { useRefMounted } from 'src/hooks/useRefMounted';

// Styles //
import ChangePasswordStyles, {
  ButtonStyleOverride,
  DialogButtonStyleOverride,
  DialogMainTitleStyleOverride,
  DialogWrapperStyleOverride,
  FormWrapperStyleOverride,
  MainTitleStyleOverride,
  SubtitleStyleOverride
} from './changePassword.styles';

const Transition = forwardRef(function Transition(
  props: TransitionProps & { children: ReactElement<any, any> },
  ref: Ref<unknown>
) {
  return <Slide direction="down" ref={ref} {...props} />;
});

function ChangePassword() {
  const isMountedRef = useRefMounted();
  const { enqueueSnackbar } = useSnackbar();
  const router = useRouter();

  const [openDialog, setOpenDialog] = useState(false);
  const korisnikInfo = window.localStorage.getItem('korisnikInfo');
  const korisnikData = JSON.parse(korisnikInfo);

  const [promjeniLozinku] = useMutation(PROMJENA_LOZINKE, {
    onCompleted: async ({ promjenaLozinke }) => {
      if (promjenaLozinke) {
        setOpenDialog(true);
      }
    },
    onError: () => {
      enqueueSnackbar(
        'Molimo Vas da unesete ispravnu staru lozinku i pokušate ponovo.',
        {
          variant: 'error',
          anchorOrigin: {
            vertical: 'bottom',
            horizontal: 'right'
          },
          autoHideDuration: 4000,
          TransitionComponent: Slide
        }
      );
    }
  });

  const handleCloseDialog = () => {
    setOpenDialog(false);
  };

  useEffect(() => {
    if (!korisnikData) {
      enqueueSnackbar(
        'Niste autorizovani za pristup ovoj ruti. Vratite se na početnu stranicu i pokušajte ponovo.',
        {
          variant: 'error',
          anchorOrigin: {
            vertical: 'top',
            horizontal: 'right'
          },
          autoHideDuration: 3000,
          TransitionComponent: Slide
        }
      );

      setTimeout(() => {
        router.push('/');
      }, 4000);
    }
  }, [korisnikData]);

  return (
    <>
      <Head>
        <title>{HEADER_TITLE}</title>
      </Head>

      <Container>
        <Container maxWidth="sm">
          <ChangePasswordStyles.FormWrapper sx={FormWrapperStyleOverride}>
            <Box>
              <Typography variant="h2" sx={MainTitleStyleOverride}>
                {MAIN_TITLE}
              </Typography>
              <Typography
                variant="h5"
                fontWeight="normal"
                sx={SubtitleStyleOverride}
              >
                {SUBTITLE}
              </Typography>
            </Box>

            <Formik
              initialValues={{
                oldPassword: '',
                password: '',
                passwordConfirm: '',
                submit: null
              }}
              validationSchema={Yup.object({
                oldPassword: Yup.string()
                  .min(8)
                  .max(255)
                  .matches(
                    /^(?=.*[A-Za-z])(?=.*\d)(?=.*[@$!%*#?&])[A-Za-z\d@$!%*#?&]{8,}$/,
                    PASSWORD_MATCHES_REQUIREMENT_ERROR_MESSAGE
                  )
                  .required(PASSWORD_FIELD_VALIDATION_MESSAGE),
                password: Yup.string()
                  .min(8)
                  .max(255)
                  .matches(
                    /^(?=.*[A-Za-z])(?=.*\d)(?=.*[@$!%*#?&])[A-Za-z\d@$!%*#?&]{8,}$/,
                    PASSWORD_MATCHES_REQUIREMENT_ERROR_MESSAGE
                  )
                  .required(PASSWORD_FIELD_VALIDATION_MESSAGE),
                passwordConfirm: Yup.string()
                  .oneOf(
                    [Yup.ref('password'), null],
                    PASSWORD_CONFIRM_FIELD_VALIDATION_MESSAGE
                  )
                  .required(PASSWORD_CONFIRM_FIELD_VALIDATION_MESSAGE1)
              })}
              onSubmit={async (
                _values,
                { setErrors, setStatus, setSubmitting }
              ) => {
                try {
                  setSubmitting(true);
                  promjeniLozinku({
                    variables: {
                      lozinka: _values.oldPassword,
                      novaLozinka: _values.password,
                      promjenaLozinkeId: korisnikData.id
                    }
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
                  <ChangePasswordStyles.OldPasswordInput
                    autoFocus
                    error={Boolean(touched.oldPassword && errors.oldPassword)}
                    fullWidth
                    margin="normal"
                    helperText={touched.oldPassword && errors.oldPassword}
                    label={OLD_PASSWORD_PLACEHOLDER}
                    name="oldPassword"
                    onBlur={handleBlur}
                    onChange={handleChange}
                    type="password"
                    value={values.oldPassword}
                    variant="outlined"
                  />
                  <ChangePasswordStyles.PasswordInput
                    autoFocus
                    error={Boolean(touched.password && errors.password)}
                    fullWidth
                    margin="normal"
                    helperText={touched.password && errors.password}
                    label={PASSWORD_PLACEHOLDER}
                    name="password"
                    onBlur={handleBlur}
                    onChange={handleChange}
                    type="password"
                    value={values.password}
                    variant="outlined"
                  />
                  <ChangePasswordStyles.PasswordConfirm
                    error={Boolean(
                      touched.passwordConfirm && errors.passwordConfirm
                    )}
                    fullWidth
                    margin="normal"
                    helperText={
                      touched.passwordConfirm && errors.passwordConfirm
                    }
                    label={CONFIRM_PASSWORD_PLACEHOLDER}
                    name="passwordConfirm"
                    onBlur={handleBlur}
                    onChange={handleChange}
                    type="password"
                    value={values.passwordConfirm}
                    variant="outlined"
                  />

                  <Button
                    sx={ButtonStyleOverride}
                    color="primary"
                    disabled={Boolean(
                      (touched.password && errors.password) ||
                        (touched.passwordConfirm && errors.passwordConfirm) ||
                        (touched.oldPassword && errors.oldPassword) ||
                        korisnikData === null
                    )}
                    type="submit"
                    fullWidth
                    size="large"
                    variant="contained"
                  >
                    {RECOVERY_BUTTON_PLACEHOLDER}
                  </Button>
                </form>
              )}
            </Formik>
          </ChangePasswordStyles.FormWrapper>
        </Container>
      </Container>

      <ChangePasswordStyles.DialogWrapper
        open={openDialog}
        maxWidth="sm"
        fullWidth
        TransitionComponent={Transition}
        keepMounted
        onClose={handleCloseDialog}
      >
        <Container sx={DialogWrapperStyleOverride}>
          <ChangePasswordStyles.AvatarSuccess>
            <CheckTwoToneIcon />
          </ChangePasswordStyles.AvatarSuccess>

          <Typography
            align="center"
            sx={DialogMainTitleStyleOverride}
            variant="h3"
          >
            {DIALOG_MAIN_TITLE}
          </Typography>

          <Button
            fullWidth
            size="large"
            variant="contained"
            onClick={handleCloseDialog}
            href={'/'}
            sx={DialogButtonStyleOverride}
          >
            {DIALOG_BUTTON_TEXT}
          </Button>
        </Container>
      </ChangePasswordStyles.DialogWrapper>
    </>
  );
}

export default ChangePassword;
