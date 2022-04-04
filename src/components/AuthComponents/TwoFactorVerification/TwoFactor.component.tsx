import { useEffect } from 'react';
import { useState } from 'react';
import router from 'next/router';
import * as Yup from 'yup';
import { Formik } from 'formik';
import Head from 'next/head';

// Components //
import { Header } from '@/components/Home/Header';

// Constants //
import { AdminDashboardRoute, UserDashboardRoute } from '@/common/routes';
import {
  CODE_FIELD_REQUIRED_MESSAGE,
  CODE_PLACEHOLDER,
  DIALOG_BUTTON_TEXT,
  DIALOG_INFO_MESSAGE1,
  DIALOG_INFO_MESSAGE2,
  DIALOG_INFO_MESSAGE3,
  DIALOG_MAIN_TITLE,
  DIALOG_SUBTITLE,
  HEADER_TITLE,
  INFO_TITLE
} from './twoFactor.constants';

// Utility //
import { useRefMounted } from 'src/hooks/useRefMounted';
import { useSnackbar } from 'notistack';
import { useVerifyQRCode } from './hooks';

// Styles //
import { Card, CircularProgress, Grid, Link, Slide } from '@mui/material';
import TwoFactorVerificationStyles, {
  DialogButtonStyleOverride,
  DialogInfoTitleStyleOverride,
  DialogMainTitleStyleOverride,
  DialogSubtitle1StyleOverride,
  DialogSubtitleStyleOverride,
  DialogWrapperStyleOverride
} from './twoFactor.styles';

export const TwoFactorVerification = () => {
  const isMountedRef = useRefMounted();
  const { enqueueSnackbar } = useSnackbar();

  const [verifyQRcode, { data: verifyData, error: verifyError }] =
    useVerifyQRCode();

  const [isSubmited, setIsSubmited] = useState(false);

  useEffect(() => {
    if (verifyError) {
      enqueueSnackbar('Your token expired. Please eneter new one.', {
        variant: 'warning',
        anchorOrigin: {
          vertical: 'bottom',
          horizontal: 'right'
        },
        autoHideDuration: 5000,
        TransitionComponent: Slide
      });
    }
  }, [verifyError]);

  useEffect(() => {
    if (verifyData) {
      if (verifyData.isValid) {
        if (verifyData.currentUser.role !== 'User') {
          router.push(AdminDashboardRoute);
        } else {
          router.push(UserDashboardRoute);
        }
      }
    }
  }, [verifyData]);

  return (
    <>
      <Head>
        <title>{HEADER_TITLE}</title>
      </Head>

      <TwoFactorVerificationStyles.MainContent>
        <Header />
        <Grid
          sx={{ px: 4, py: 20 }}
          container
          direction="row"
          justifyContent="center"
          alignItems="stretch"
          spacing={3}
        >
          <Grid item lg={4} xs={12}>
            <Card>
              <TwoFactorVerificationStyles.DialogInnerWrapper
                sx={DialogWrapperStyleOverride}
              >
                <TwoFactorVerificationStyles.DialogMainTitle
                  sx={DialogMainTitleStyleOverride}
                  variant="h2"
                >
                  {DIALOG_MAIN_TITLE}
                </TwoFactorVerificationStyles.DialogMainTitle>
                <TwoFactorVerificationStyles.DialogSubtitle
                  variant="h4"
                  color="text.secondary"
                  fontWeight="normal"
                  sx={DialogSubtitleStyleOverride}
                >
                  {DIALOG_SUBTITLE}
                </TwoFactorVerificationStyles.DialogSubtitle>
                <Formik
                  initialValues={{
                    code: '',
                    submit: null
                  }}
                  validationSchema={Yup.object().shape({
                    code: Yup.string()
                      .max(7)
                      .required(CODE_FIELD_REQUIRED_MESSAGE)
                  })}
                  onSubmit={async (
                    _values,
                    { setErrors, setStatus, setSubmitting }
                  ) => {
                    try {
                      setSubmitting(true);
                      setIsSubmited(true);
                      verifyQRcode(_values.code);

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
                      <TwoFactorVerificationStyles.CodeInput
                        error={Boolean(touched.code && errors.code)}
                        fullWidth
                        helperText={touched.code && errors.code}
                        label={CODE_PLACEHOLDER}
                        margin="normal"
                        name="code"
                        onBlur={handleBlur}
                        onChange={handleChange}
                        type="text"
                        value={values.code}
                        variant="outlined"
                      />
                      <TwoFactorVerificationStyles.DialogButton
                        fullWidth
                        startIcon={
                          isSubmited ? <CircularProgress size="1rem" /> : null
                        }
                        size="large"
                        variant="contained"
                        type="submit"
                        sx={DialogButtonStyleOverride}
                      >
                        {DIALOG_BUTTON_TEXT}
                      </TwoFactorVerificationStyles.DialogButton>
                    </form>
                  )}
                </Formik>
              </TwoFactorVerificationStyles.DialogInnerWrapper>
            </Card>
            <TwoFactorVerificationStyles.DialogSubtitle
              variant="h4"
              fontWeight="600"
              color={'text.secondary'}
              sx={DialogInfoTitleStyleOverride}
            >
              {INFO_TITLE}
            </TwoFactorVerificationStyles.DialogSubtitle>
            <TwoFactorVerificationStyles.DialogSubtitle
              variant="h5"
              fontWeight="normal"
              color={'text.secondary'}
              sx={DialogSubtitle1StyleOverride}
            >
              {DIALOG_INFO_MESSAGE1}
              <Link href={'mailto: support@dexstar.io'}>
                {DIALOG_INFO_MESSAGE2}
              </Link>
              {DIALOG_INFO_MESSAGE3}
            </TwoFactorVerificationStyles.DialogSubtitle>
          </Grid>
        </Grid>
      </TwoFactorVerificationStyles.MainContent>
    </>
  );
};
