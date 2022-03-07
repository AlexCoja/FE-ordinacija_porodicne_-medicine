import * as Yup from 'yup';
import { useRouter } from 'next/router';
import { useFormik } from 'formik';

import {
  Button,
  Checkbox,
  FormHelperText,
  TextField,
  Typography,
  FormControlLabel,
  CircularProgress
} from '@mui/material';

// Components //
import Link from '@/components/ThemeComponents/Link';

// Constants //
import {
  BUTTON_PLACEHOLDER,
  EMAIL_LABEL_PLACEHOLDER,
  EMAIL_REQUIRED_MESSAGE,
  EMAIL_VALIDATION_MESSAGE,
  PASSWORD_LABEL_PLACEHOLDER,
  PASSWORD_REQUIRED_MESSAGE,
  TERMS_AND_CONDITION_REQUIRED_MESSAGE,
  TERMS_AND_CONDITION_TEX1,
  TERMS_AND_CONDITION_TEX2
} from '../AuthComponents.constants';

// Utility //
import { useAuth } from 'src/hooks/useAuth';
import { useRefMounted } from 'src/hooks/useRefMounted';

// Styles //
import { ButtonStyleOverride } from './registerForm.styles';

export const RegisterForm = (props) => {
  const { register } = useAuth() as any;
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
      password: Yup.string()
        .min(8)
        .max(255)
        .required(PASSWORD_REQUIRED_MESSAGE),
      terms: Yup.boolean().oneOf([true], TERMS_AND_CONDITION_REQUIRED_MESSAGE)
    }),
    onSubmit: async (values, helpers): Promise<void> => {
      try {
        await register(values.email, values.password);

        if (isMountedRef()) {
          const backTo = (router.query.backTo as string) || '/dashboards/user';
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
      <TextField
        error={Boolean(formik.touched.email && formik.errors.email)}
        fullWidth
        autoFocus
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
      <TextField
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
            <Typography variant="body2">
              {TERMS_AND_CONDITION_TEX1}
              <Link href="#">{TERMS_AND_CONDITION_TEX2}</Link>.
            </Typography>
          </>
        }
      />
      {Boolean(formik.touched.terms && formik.errors.terms) && (
        <FormHelperText error>{formik.errors.terms}</FormHelperText>
      )}
      <Button
        sx={ButtonStyleOverride}
        color="primary"
        startIcon={
          formik.isSubmitting ? <CircularProgress size="1rem" /> : null
        }
        disabled={formik.isSubmitting}
        type="submit"
        fullWidth
        size="large"
        variant="contained"
      >
        {BUTTON_PLACEHOLDER}
      </Button>
    </form>
  );
};
