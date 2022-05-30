import { useEffect } from 'react';
import * as Yup from 'yup';
import { useRouter } from 'next/router';
import { useFormik } from 'formik';

// Constants //
import {
  BUTTON_PLACEHOLDER,
  CONFIRM_PASSWORD_PLACEHOLDER,
  CONFIRM_PASSWORD_REQUIRED_MESSAGE,
  EMAIL_LABEL_PLACEHOLDER,
  EMAIL_REQUIRED_MESSAGE,
  EMAIL_VALIDATION_MESSAGE,
  PASSWORD_CONFIRM_FIELD_VALIDATION_MESSAGE,
  PASSWORD_LABEL_PLACEHOLDER,
  PASSWORD_MATCHES_REQUIREMENT_ERROR_MESSAGE,
  PASSWORD_REQUIRED_MESSAGE,
  TERMS_AND_CONDITION_REQUIRED_MESSAGE,
  TERMS_AND_CONDITION_TEX1,
  TERMS_AND_CONDITION_TEX2
} from '../../AuthComponents.constants';

// Utility //
import { useRefMounted } from 'src/hooks/useRefMounted';
import { useRegister } from './hooks';
import { RegisterVerificationRoute } from '@/common/routes';
import { useSnackbar } from 'notistack';

// Styles //
import {
  Checkbox,
  FormHelperText,
  FormControlLabel,
  CircularProgress,
  Slide
} from '@mui/material';

import RegisterFormStyles, { ButtonStyleOverride } from './registerForm.styles';

export const RegisterForm = (props) => {
  const [userRegistration, { data: registerData, error: registerError }] =
    useRegister();
  const isMountedRef = useRefMounted();
  const router = useRouter();
  const { enqueueSnackbar } = useSnackbar();

  const formik = useFormik({
    initialValues: {
      email: '',
      password: '',
      passwordConfirm: '',
      terms: false,
      submit: null
    },
    validationSchema: Yup.object({
      email: Yup.string()
        .email(EMAIL_VALIDATION_MESSAGE)
        .max(255)
        .required(EMAIL_REQUIRED_MESSAGE),
      password: Yup.string()
        .min(8)
        .max(255)
        .matches(
          /^(?=.*[A-Za-z])(?=.*\d)(?=.*[@$!%*#?&])[A-Za-z\d@$!%*#?&]{8,}$/,
          PASSWORD_MATCHES_REQUIREMENT_ERROR_MESSAGE
        )
        .required(PASSWORD_REQUIRED_MESSAGE),
      passwordConfirm: Yup.string()
        .oneOf(
          [Yup.ref('password'), null],
          PASSWORD_CONFIRM_FIELD_VALIDATION_MESSAGE
        )
        .required(CONFIRM_PASSWORD_REQUIRED_MESSAGE),
      terms: Yup.boolean().oneOf([true], TERMS_AND_CONDITION_REQUIRED_MESSAGE)
    }),
    onSubmit: async (values, helpers): Promise<void> => {
      try {
        const data = {
          email: values.email,
          password: values.password
        };

        helpers.setSubmitting(true);
        await userRegistration(data);
      } catch (err) {
        if (isMountedRef()) {
          helpers.setStatus({ success: false });
          helpers.setErrors({ submit: err.message });
          helpers.setSubmitting(false);
        }
      }
    }
  });

  useEffect(() => {
    if (registerData) {
      if (registerData.message) {
        enqueueSnackbar(registerData.message, {
          variant: 'error',
          anchorOrigin: {
            vertical: 'bottom',
            horizontal: 'right'
          },
          autoHideDuration: 4000,
          TransitionComponent: Slide
        });
      } else {
        router.push(RegisterVerificationRoute);
      }
    }
  }, [registerData]);

  useEffect(() => {
    if (registerError) {
      enqueueSnackbar(registerError.Password, {
        variant: 'error',
        anchorOrigin: {
          vertical: 'bottom',
          horizontal: 'right'
        },
        autoHideDuration: 4000,
        TransitionComponent: Slide
      });
    }
  }, [registerError]);

  return (
    <form noValidate onSubmit={formik.handleSubmit} {...props}>
      <RegisterFormStyles.EmailInput
        error={Boolean(formik.touched.email && formik.errors.email)}
        fullWidth
        margin="normal"
        name="email"
        helperText={formik.touched.email && formik.errors.email}
        label={EMAIL_LABEL_PLACEHOLDER}
        onBlur={formik.handleBlur}
        onChange={formik.handleChange}
        type="email"
        value={formik.values.email}
        variant="outlined"
      />
      <RegisterFormStyles.PasswordInput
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
      <RegisterFormStyles.PasswordConfirm
        error={Boolean(
          formik.touched.passwordConfirm && formik.errors.passwordConfirm
        )}
        fullWidth
        margin="normal"
        helperText={
          formik.touched.passwordConfirm && formik.errors.passwordConfirm
        }
        label={CONFIRM_PASSWORD_PLACEHOLDER}
        name="passwordConfirm"
        onBlur={formik.handleBlur}
        onChange={formik.handleChange}
        type="password"
        value={formik.values.passwordConfirm}
        variant="outlined"
      />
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
            <RegisterFormStyles.TermsAndConditionWrapper variant="body2">
              {TERMS_AND_CONDITION_TEX1}
              <RegisterFormStyles.TermsAndConditionLink href="/privacy-policy">
                {TERMS_AND_CONDITION_TEX2}
              </RegisterFormStyles.TermsAndConditionLink>
              .
            </RegisterFormStyles.TermsAndConditionWrapper>
          </>
        }
      />
      {Boolean(formik.touched.terms && formik.errors.terms) && (
        <FormHelperText error>{formik.errors.terms}</FormHelperText>
      )}
      <RegisterFormStyles.SubmitButton
        sx={ButtonStyleOverride}
        color="primary"
        startIcon={
          formik.isSubmitting ? <CircularProgress size="1rem" /> : null
        }
        disabled={
          formik.errors.email
            ? true
            : false || formik.errors.password
            ? true
            : false || formik.errors.passwordConfirm
            ? true
            : false || formik.errors.terms
            ? true
            : false
        }
        type="submit"
        fullWidth
        size="large"
        variant="contained"
      >
        {BUTTON_PLACEHOLDER}
      </RegisterFormStyles.SubmitButton>
    </form>
  );
};
