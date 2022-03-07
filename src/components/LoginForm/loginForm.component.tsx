import * as Yup from 'yup';
import { useRouter } from 'next/router';
import { useFormik } from 'formik';
import {
  FormControlLabel,
  Checkbox,
  FormHelperText,
  CircularProgress,
  FormControl
} from '@mui/material';

// Components //
import Link from '@/components/ThemeComponents/Link';

// Utility //
import { useAuth } from 'src/hooks/useAuth';
import { useRefMounted } from 'src/hooks/useRefMounted';
import { useTranslation } from 'react-i18next';

// Styles //
import LoginFormStyles, { LinearGradient } from './loginForm.styles';
import { borderRadius } from '@mui/system';

export const LoginForm = (props) => {
  const { t }: { t: any } = useTranslation();
  const { login } = useAuth() as any;
  const isMountedRef = useRefMounted();
  const router = useRouter();

  const formik = useFormik({
    initialValues: {
      email: '',
      password: '',
      terms: true,
      submit: null
    },
    validationSchema: Yup.object({
      email: Yup.string()
        .email(t('The email provided should be a valid email address'))
        .max(255)
        .required(t('The email field is required')),
      password: Yup.string()
        .max(255)
        .required(t('The password field is required')),
      terms: Yup.boolean().oneOf(
        [true],
        t('You must agree to our terms and conditions')
      )
    }),
    onSubmit: async (values, helpers): Promise<void> => {
      try {
        await login(values.email, values.password);

        if (isMountedRef()) {
          const backTo =
            (router.query.backTo as string) || '/dashboards/reports';
          router.push(backTo);
        }
      } catch (err) {
        console.error(err);
        if (isMountedRef()) {
          helpers.setStatus({ success: false });
          helpers.setErrors({ submit: err.message });
          helpers.setSubmitting(false);
        }
      }
    }
  });

  return (
    <form noValidate onSubmit={formik.handleSubmit} {...props}>
      <LoginFormStyles.EmailInput
        sx={{ borderRadius: 0, borderColor: '#000' }}
        error={Boolean(formik.touched.email && formik.errors.email)}
        fullWidth
        margin="normal"
        autoFocus
        helperText={formik.touched.email && formik.errors.email}
        label={t('Email address')}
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
        label={t('Password')}
        name="password"
        onBlur={formik.handleBlur}
        onChange={formik.handleChange}
        type="password"
        value={formik.values.password}
        variant="outlined"
      />

      <LoginFormStyles.FormCheckWrapper
        mt={2}
        alignItems="center"
        display="flex"
        justifyContent="space-between"
      >
        <FormControlLabel
          control={
            <Checkbox
              checked={formik.values.terms}
              name="terms"
              color="info"
              onChange={formik.handleChange}
            />
          }
          label={
            <>
              <LoginFormStyles.TermsAndConditionText variant="body2">
                {t('I accept the')}{' '}
                <LoginFormStyles.TermsAndConditionLink href="#">
                  {t('terms and conditions')}
                </LoginFormStyles.TermsAndConditionLink>
                .
              </LoginFormStyles.TermsAndConditionText>
            </>
          }
        />
        <Link href="/auth/recover-password">
          <LoginFormStyles.LostPasswordText variant="body2">
            {t('Lost password?')}
          </LoginFormStyles.LostPasswordText>
        </Link>
      </LoginFormStyles.FormCheckWrapper>

      {Boolean(formik.touched.terms && formik.errors.terms) && (
        <FormHelperText error>{formik.errors.terms}</FormHelperText>
      )}

      <LoginFormStyles.SubmitButton
        sx={{
          mt: 4,
          background: LinearGradient,
          borderRadius: 0,
          height: 56
        }}
        startIcon={
          formik.isSubmitting ? <CircularProgress size="1rem" /> : null
        }
        disabled={formik.isSubmitting}
        type="submit"
        fullWidth
        size="large"
        variant="contained"
      >
        {t('Sign in')}
      </LoginFormStyles.SubmitButton>
    </form>
  );
};
