import { useEffect, useState } from 'react';
import * as Yup from 'yup';
import { useRouter } from 'next/router';
import { useFormik } from 'formik';
import {
  FormControlLabel,
  Checkbox,
  FormHelperText,
  CircularProgress
} from '@mui/material';

// Components //
import Link from '@/components/ThemeComponents/Link';

// Utility //
import { useLogin } from './hooks';
import { useRefMounted } from 'src/hooks/useRefMounted';
import {
  AdminDashboardRoute,
  RecoverPasswordRoute,
  // RegisterVerificationRoute,
  TwoFactorValidationRoute,
  UserDashboardRoute
} from '@/common/routes';

// Constants //
import {
  EMAIL_LABEL_PLACEHOLDER,
  EMAIL_REQUIRED_MESSAGE,
  EMAIL_VALIDATION_MESSAGE,
  LOST_PASSWORD_TEXT,
  PASSWORD_LABEL_PLACEHOLDER,
  PASSWORD_REQUIRED_MESSAGE,
  SIGN_IN_BUTTON,
  TERMS_AND_CONDITION_REQUIRED_MESSAGE,
  TERMS_AND_CONDITION_TEX1,
  TERMS_AND_CONDITION_TEX2
} from '../AuthComponents.constants';

// Styles //
import LoginFormStyles, { SubmitButtonStyleOverride } from './loginForm.styles';

export const LoginForm = (props) => {
  const [isSubmited, setIsSubmited] = useState(false);
  const [userLogin, { data: loginData }] = useLogin();
  const isMountedRef = useRefMounted();
  const router = useRouter();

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
      password: Yup.string().max(255).required(PASSWORD_REQUIRED_MESSAGE),
      terms: Yup.boolean().oneOf([true], TERMS_AND_CONDITION_REQUIRED_MESSAGE)
    }),
    onSubmit: async (values, helpers): Promise<void> => {
      try {
        const data = {
          email: values.email,
          password: values.password
        };

        await userLogin(data);

        setIsSubmited(true);
        if (isMountedRef()) {
          const backTo = router.query.backTo as string;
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

  useEffect(() => {
    if (loginData) {
      // if (loginData.state !== 'Created') {
      if (loginData.twoFactorAuth === 'True') {
        //TODO: revert to be equal to true
        router.push(TwoFactorValidationRoute);
      } else {
        if (loginData.role === 'Admin') {
          router.push(AdminDashboardRoute);
        } else {
          router.push(UserDashboardRoute);
        }
      }
      // } else {
      //   router.push(RegisterVerificationRoute);
      // }
    }
  }, [loginData]);

  return (
    <form noValidate onSubmit={formik.handleSubmit} {...props}>
      <LoginFormStyles.EmailInput
        error={Boolean(formik.touched.email && formik.errors.email)}
        fullWidth
        margin="normal"
        autoFocus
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
                {TERMS_AND_CONDITION_TEX1}
                <LoginFormStyles.TermsAndConditionLink href="#">
                  {TERMS_AND_CONDITION_TEX2}
                </LoginFormStyles.TermsAndConditionLink>
              </LoginFormStyles.TermsAndConditionText>
            </>
          }
        />
        <Link href={RecoverPasswordRoute}>
          <LoginFormStyles.LostPasswordText variant="body2" fontWeight={600}>
            {LOST_PASSWORD_TEXT}
          </LoginFormStyles.LostPasswordText>
        </Link>
      </LoginFormStyles.FormCheckWrapper>

      {Boolean(formik.touched.terms && formik.errors.terms) && (
        <FormHelperText error>{formik.errors.terms}</FormHelperText>
      )}

      <LoginFormStyles.SubmitButton
        sx={SubmitButtonStyleOverride}
        startIcon={isSubmited ? <CircularProgress size="1rem" /> : null}
        disabled={formik.isSubmitting}
        type="submit"
        fullWidth
        size="large"
        variant="contained"
      >
        {SIGN_IN_BUTTON}
      </LoginFormStyles.SubmitButton>
    </form>
  );
};
