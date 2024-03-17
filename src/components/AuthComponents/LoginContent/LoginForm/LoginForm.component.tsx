import { useEffect, useState } from 'react';
import * as Yup from 'yup';
import { useRouter } from 'next/router';
import { useFormik } from 'formik';
import { useSnackbar } from 'notistack';
import { CircularProgress, Slide } from '@mui/material';

// Components //
import Link from '@/components/ThemeComponents/Link';

// Utility //
import { useLogin } from './hooks';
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

// Styles //
import LoginFormStyles, { SubmitButtonStyleOverride } from './loginForm.styles';

export const LoginForm = (props) => {
  const [isSubmited, setIsSubmited] = useState(false);

  // const [userLogin, { data: loginData, error: loginError }] = useLogin();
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
        const data = {
          email: values.email,
          password: values.password
        };

        // await userLogin(data);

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

  // useEffect(() => {
  //   if (loginData) {
  //     if (loginData.banned === 'False') {
  //       if (loginData.state !== 'Created') {
  //         if (loginData.twoFactorAuth === 'True') {
  //           router.push(TwoFactorValidationRoute);
  //         } else {
  //           if (
  //             loginData.role === 'AdminEditor' ||
  //             loginData.role === 'AdminReader'
  //           ) {
  //             router.push(AdminDashboardRoute);
  //           } else {
  //             router.push(UserDashboardRoute);
  //           }
  //         }
  //       } else {
  //         router.push(RegisterVerificationRoute);
  //       }
  //     } else {
  //       router.push(BannedUserRoute);
  //     }
  //   }
  // }, [loginData]);

  // useEffect(() => {
  //   if (loginError) {
  //     enqueueSnackbar('Entered credentials are not good. Please try again!', {
  //       variant: 'error',
  //       anchorOrigin: {
  //         vertical: 'bottom',
  //         horizontal: 'right'
  //       },
  //       autoHideDuration: 3000,
  //       TransitionComponent: Slide
  //     });
  //   }
  // }, [loginError]);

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
          <Link href={''}>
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
