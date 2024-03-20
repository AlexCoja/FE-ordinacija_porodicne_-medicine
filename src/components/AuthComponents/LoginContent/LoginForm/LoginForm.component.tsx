import { useState } from 'react';
import { useMutation } from '@apollo/client';

import * as Yup from 'yup';
import { useRouter } from 'next/router';
import { useFormik } from 'formik';
import { useSnackbar } from 'notistack';
import { CircularProgress, Slide } from '@mui/material';
import { useAuth } from '@/hooks/useAuth';

// Components //
import Link from '@/components/ThemeComponents/Link';

// Utility //
import { useRefMounted } from 'src/hooks/useRefMounted';

// Constants //
import {
  EMAIL_LABEL_PLACEHOLDER,
  EMAIL_REQUIRED_MESSAGE,
  EMAIL_VALIDATION_MESSAGE,
  LOST_PASSWORD_TEXT,
  PASSWORD_LABEL_PLACEHOLDER,
  PASSWORD_REQUIRED_MESSAGE,
  SIGN_IN_BUTTON
} from '../../AuthComponents.constants';
import { BANNER_SUCCESS_MESSAGE } from '../login.constants';
import PRIJAVA_KORISNIKA from '@/graphql/mutations/prijavaKorisnika';

// Styles //
import LoginFormStyles, { SubmitButtonStyleOverride } from './loginForm.styles';

export const LoginForm = (props) => {
  const { login } = useAuth() as any;
  const [isSubmited, setIsSubmited] = useState(false);

  const [prijaviPostojecegKorisnika] = useMutation(PRIJAVA_KORISNIKA, {
    onCompleted: async ({ prijavaKorisnika }) => {
      enqueueSnackbar(BANNER_SUCCESS_MESSAGE, {
        variant: 'success',
        anchorOrigin: {
          vertical: 'bottom',
          horizontal: 'right'
        },
        autoHideDuration: 3000,
        TransitionComponent: Slide
      });

      if (prijavaKorisnika) {
        localStorage.setItem('korisnikInfo', JSON.stringify(prijavaKorisnika));

        await login();
        router.push('/dashboard/zakazani-pregledi');
      }
    },
    onError: (error) => {
      enqueueSnackbar(
        'Nije moguće izvršiti prijavu. Korisničko ime ili lozinka nisu ispravno unešeni!',
        {
          variant: 'error',
          anchorOrigin: {
            vertical: 'bottom',
            horizontal: 'right'
          },
          autoHideDuration: 3000,
          TransitionComponent: Slide
        }
      );
    }
  });

  const isMountedRef = useRefMounted();
  const router = useRouter();
  const { enqueueSnackbar } = useSnackbar();

  const formik = useFormik({
    initialValues: {
      email: '',
      password: '',
      terms: false,
      submit: null
    },
    validationSchema: Yup.object({
      email: Yup.string()
        .email(EMAIL_VALIDATION_MESSAGE)
        .max(255)
        .required(EMAIL_REQUIRED_MESSAGE),
      password: Yup.string().max(255).required(PASSWORD_REQUIRED_MESSAGE)
    }),
    onSubmit: async (values, helpers): Promise<void> => {
      try {
        await prijaviPostojecegKorisnika({
          variables: { email: values.email, lozinka: values.password }
        });

        setIsSubmited(true);
        if (isMountedRef()) {
          const backTo = router.query.backTo as string;
          router.push(backTo);
        }
      } catch (err) {
        if (isMountedRef()) {
          helpers.setStatus({ success: false });
          helpers.setErrors({ submit: err.message });
          helpers.setSubmitting(false);
        }
      }
    }
  });

  return (
    <>
      <form noValidate onSubmit={formik.handleSubmit} {...props}>
        <LoginFormStyles.EmailInput
          error={Boolean(formik.touched.email && formik.errors.email)}
          fullWidth
          margin="normal"
          helperText={formik.touched.email && formik.errors.email}
          label={EMAIL_LABEL_PLACEHOLDER}
          name="email"
          onBlur={formik.handleBlur}
          onChange={formik.handleChange}
          type="email"
          value={formik.values.email}
          variant="outlined"
        />
        <LoginFormStyles.PasswordInput
          error={Boolean(formik.touched.password && formik.errors.password)}
          fullWidth
          margin="normal"
          helperText={formik.touched.password && formik.errors.password}
          label={PASSWORD_LABEL_PLACEHOLDER}
          name="password"
          onBlur={formik.handleBlur}
          onChange={formik.handleChange}
          type="password"
          value={formik.values.password}
          variant="outlined"
        />

        <LoginFormStyles.FormCheckWrapper
          mt={2}
          alignItems="end"
          display="flex"
          justifyContent="flex-end"
        >
          <Link href={'/auth/oporavak-lozinke'}>
            <LoginFormStyles.LostPasswordText variant="body2" fontWeight={500}>
              {LOST_PASSWORD_TEXT}
            </LoginFormStyles.LostPasswordText>
          </Link>
        </LoginFormStyles.FormCheckWrapper>

        <LoginFormStyles.SubmitButton
          sx={SubmitButtonStyleOverride}
          startIcon={
            isSubmited ? <CircularProgress size="1rem" color="inherit" /> : null
          }
          disabled={formik.isSubmitting}
          type="submit"
          fullWidth
          size="large"
          variant="contained"
        >
          {SIGN_IN_BUTTON}
        </LoginFormStyles.SubmitButton>
      </form>
    </>
  );
};
