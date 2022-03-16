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

// Constants //
import {
  DIALOG_BUTTON_TEXT,
  DIALOG_MAIN_TITLE,
  HEADER_TITLE,
  MAIN_TITLE,
  RECOVERY_BUTTON_PLACEHOLDER,
  SUBTITLE
} from './twoFactor.constants';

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
} from './twoFactor.styles';

const Transition = forwardRef(function Transition(
  props: TransitionProps & { children: ReactElement<any, any> },
  ref: Ref<unknown>
) {
  return <Slide direction="down" ref={ref} {...props} />;
});

function RecoverPassword() {
  const isMountedRef = useRefMounted();

  const [openDialog, setOpenDialog] = useState(false);

  const handleOpenDialog = () => {
    setOpenDialog(true);
  };

  const handleCloseDialog = () => {
    // setOpenDialog(false);
  };

  return (
    <>
      <Head>
        <title>{HEADER_TITLE}</title>
      </Head>
      <RecoverPasswordStyles.MainContent>
        <RecoverPasswordStyles.MainWrapper maxWidth="sm">
          <RecoverPasswordStyles.FormWrapper sx={FormWrapperStyleOverride}>
            <RecoverPasswordStyles.MainTitleWrapper textAlign={'center'}>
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
                submit: null
              }}
              onSubmit={async (
                _values,
                { setErrors, setStatus, setSubmitting }
              ) => {
                try {
                  setSubmitting(true);
                  // recoverPassword(_values.email);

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
              {({ handleSubmit }) => (
                <form noValidate onSubmit={handleSubmit}>
                  <RecoverPasswordStyles.RecoveryButton
                    sx={ButtonStyleOverride}
                    color="primary"
                    onClick={handleOpenDialog}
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
          <RecoverPasswordStyles.DialogMainTitle
            align="center"
            sx={DialogMainTitleStyleOverride}
            variant="h3"
          >
            {DIALOG_MAIN_TITLE}
          </RecoverPasswordStyles.DialogMainTitle>
          <Formik
            initialValues={{
              code: '',
              submit: null
            }}
            validationSchema={Yup.object().shape({
              code: Yup.string().max(7).required("requiredText")
            })}
            onSubmit={async (
              _values,
              { setErrors, setStatus, setSubmitting }
            ) => {
              try {
                setSubmitting(true);
                // recoverPassword(_values.email);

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
                <RecoverPasswordStyles.EmailInput
                  error={Boolean(touched.code && errors.code)}
                  fullWidth
                  helperText={touched.code && errors.code}
                  label={'code'}
                  margin="normal"
                  name="code"
                  onBlur={handleBlur}
                  onChange={handleChange}
                  type="text"
                  value={values.code}
                  variant="outlined"
                />
                <RecoverPasswordStyles.DialogButton
                  fullWidth
                  size="large"
                  variant="contained"
                  type="submit"
                  onClick={handleCloseDialog}
                  sx={DialogButtonStyleOverride}
                >
                  {DIALOG_BUTTON_TEXT}
                </RecoverPasswordStyles.DialogButton>
              </form>
            )}
          </Formik>
        </RecoverPasswordStyles.DialogInnerWrapper>
      </RecoverPasswordStyles.DialogWrapper>
    </>
  );
}

RecoverPassword.getLayout = (page) => (
  <Guest>
    <BaseLayout>{page}</BaseLayout>
  </Guest>
);

export default RecoverPassword;
