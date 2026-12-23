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
import CHANGE_PASSWORD from '@/graphql/mutations/changePassword';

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
  const userInfo = window.localStorage.getItem('userInfo');
  const userData = JSON.parse(userInfo);

  const [submitNewPassword] = useMutation(CHANGE_PASSWORD, {
    onCompleted: async ({ changePassword }) => {
      if (changePassword) {
        setOpenDialog(true);
      }
    },
    onError: () => {
      enqueueSnackbar('Please enter the correct old password and try again.', {
        variant: 'error',
        anchorOrigin: {
          vertical: 'bottom',
          horizontal: 'right'
        },
        autoHideDuration: 4000,
        TransitionComponent: Slide
      });
    }
  });

  const handleCloseDialog = () => {
    setOpenDialog(false);
  };

  useEffect(() => {
    if (!userData) {
      enqueueSnackbar(
        'You are not allowed to open this page. Go back to the home page and try again.',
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
  }, [userData]);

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
                  submitNewPassword({
                    variables: {
                      password: _values.oldPassword,
                      newPassword: _values.password,
                      userId: userData.id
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
                        userData === null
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
