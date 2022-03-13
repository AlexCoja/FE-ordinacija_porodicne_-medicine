import type { ReactElement } from 'react';
import { useState, forwardRef, Ref } from 'react';
import * as Yup from 'yup';
import { Formik } from 'formik';
import Head from 'next/head';

import { Slide } from '@mui/material';

// Components //
import BaseLayout from 'src/layouts/BaseLayout';
import { TransitionProps } from '@mui/material/transitions';
import { Guest } from '@/components/ThemeComponents/Guest';
import Link from '@/components/ThemeComponents/Link';

// Constants //
import {
  DIALOG_BUTTON_TEXT,
  DIALOG_MAIN_TITLE,
  PASSWORD_FIELD_VALIDATION_MESSAGE,
  PASSWORD_PLACEHOLDER,
  HEADER_TITLE,
  MAIN_TITLE,
  RECOVERY_BUTTON_PLACEHOLDER,
  SUBTITLE
} from './changePassword.constants';

// Assets //
import CheckTwoToneIcon from '@mui/icons-material/CheckTwoTone';

// Utility //
import { useRefMounted } from 'src/hooks/useRefMounted';
import { LoginRoute } from '@/common/routes';
import { useChnagePassword } from './hooks';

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
  const [changePassword] = useChnagePassword();
  const isMountedRef = useRefMounted();

  const [openDialog, setOpenDialog] = useState(false);

  const handleOpenDialog = () => {
    setOpenDialog(true);
  };

  const handleCloseDialog = () => {
    setOpenDialog(false);
  };

  return (
    <>
      <Head>
        <title>{HEADER_TITLE}</title>
      </Head>
      <ChangePasswordStyles.MainContent>
        <ChangePasswordStyles.MainWrapper maxWidth="sm">
          <ChangePasswordStyles.FormWrapper sx={FormWrapperStyleOverride}>
            <ChangePasswordStyles.MainTitleWrapper>
              <ChangePasswordStyles.MainTitle
                variant="h2"
                sx={MainTitleStyleOverride}
              >
                {MAIN_TITLE}
              </ChangePasswordStyles.MainTitle>
              <ChangePasswordStyles.Subtitle
                variant="h5"
                color="text.secondary"
                fontWeight="normal"
                sx={SubtitleStyleOverride}
              >
                {SUBTITLE}
              </ChangePasswordStyles.Subtitle>
            </ChangePasswordStyles.MainTitleWrapper>

            <Formik
              initialValues={{
                password: '',
                submit: null
              }}
              validationSchema={Yup.object().shape({
                password: Yup.string()
                  .min(8)
                  .max(255)
                  .required(PASSWORD_FIELD_VALIDATION_MESSAGE)
              })}
              onSubmit={async (
                _values,
                { setErrors, setStatus, setSubmitting }
              ) => {
                try {
                  setSubmitting(true);
                  changePassword(_values.password); //TODO: Optionally add userId for BE validation

                  if (isMountedRef()) {
                    setStatus({ success: true });
                    setSubmitting(false);
                  }
                } catch (err) {
                  console.error(err);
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

                  <ChangePasswordStyles.RecoveryButton
                    sx={ButtonStyleOverride}
                    color="primary"
                    disabled={Boolean(touched.password && errors.password)}
                    onClick={handleOpenDialog}
                    type="submit"
                    fullWidth
                    size="large"
                    variant="contained"
                  >
                    {RECOVERY_BUTTON_PLACEHOLDER}
                  </ChangePasswordStyles.RecoveryButton>
                </form>
              )}
            </Formik>
          </ChangePasswordStyles.FormWrapper>
        </ChangePasswordStyles.MainWrapper>
      </ChangePasswordStyles.MainContent>

      <ChangePasswordStyles.DialogWrapper
        open={openDialog}
        maxWidth="sm"
        fullWidth
        TransitionComponent={Transition}
        keepMounted
        onClose={handleCloseDialog}
      >
        <ChangePasswordStyles.DialogInnerWrapper
          sx={DialogWrapperStyleOverride}
        >
          <ChangePasswordStyles.AvatarSuccess>
            <CheckTwoToneIcon />
          </ChangePasswordStyles.AvatarSuccess>

          <ChangePasswordStyles.DialogMainTitle
            align="center"
            sx={DialogMainTitleStyleOverride}
            variant="h3"
          >
            {DIALOG_MAIN_TITLE}
          </ChangePasswordStyles.DialogMainTitle>

          <ChangePasswordStyles.DialogButton
            fullWidth
            component={Link}
            size="large"
            variant="contained"
            onClick={handleCloseDialog}
            href={LoginRoute}
            sx={DialogButtonStyleOverride}
          >
            {DIALOG_BUTTON_TEXT}
          </ChangePasswordStyles.DialogButton>
        </ChangePasswordStyles.DialogInnerWrapper>
      </ChangePasswordStyles.DialogWrapper>
    </>
  );
}

ChangePassword.getLayout = (page) => (
  <Guest>
    <BaseLayout>{page}</BaseLayout>
  </Guest>
);

export default ChangePassword;
