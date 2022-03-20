import { ReactElement, useEffect } from 'react';
import { useState, forwardRef, Ref } from 'react';
import * as Yup from 'yup';
import { Formik } from 'formik';
import Head from 'next/head';

import { CircularProgress, Slide } from '@mui/material';

// Components //
import BaseLayout from 'src/layouts/BaseLayout';
import { TransitionProps } from '@mui/material/transitions';
import { Guest } from '@/components/ThemeComponents/Guest';
import { Header } from '@/components/Header';

// Constants //
import {
  CODE_FIELD_REQUIRED_MESSAGE,
  CODE_PLACEHOLDER,
  DIALOG_BUTTON_TEXT,
  DIALOG_MAIN_TITLE,
  DIALOG_SUBTITLE,
  HEADER_TITLE,
  MAIN_TITLE,
  RECOVERY_BUTTON_PLACEHOLDER,
  SUBTITLE
} from './twoFactor.constants';

// Utility //
import { useRefMounted } from 'src/hooks/useRefMounted';
import { useSnackbar } from 'notistack';
import { useTwoFactorValidation } from './hooks';

// Styles //
import TwoFactorVerificationStyles, {
  ButtonStyleOverride,
  DialogButtonStyleOverride,
  DialogMainTitleStyleOverride,
  DialogSubtitleStyleOverride,
  DialogWrapperStyleOverride,
  FormWrapperStyleOverride,
  MainTitleStyleOverride,
  QRCodeStyleOverride,
  SubtitleStyleOverride
} from './twoFactor.styles';

const Transition = forwardRef(function Transition(
  props: TransitionProps & { children: ReactElement<any, any> },
  ref: Ref<unknown>
) {
  return <Slide direction="down" ref={ref} {...props} />;
});

function TwoFactorVerification() {
  const isMountedRef = useRefMounted();
  const { enqueueSnackbar } = useSnackbar();

  const [getQRCode, verifyQRcode, { data: qrCodeData }] =
    useTwoFactorValidation();

  const [openDialog, setOpenDialog] = useState(false);
  const [isSubmited, setIsSubmited] = useState(false);
  const [qrCodeBase64, setQrCodeBase64] = useState('');

  const handleOpenDialog = () => {
    setOpenDialog(true);
  };

  const handleCloseDialog = () => {
    setIsSubmited(true);
  };

  useEffect(() => {
    getQRCode();
  }, []);

  useEffect(() => {
    if (qrCodeData) {
      setQrCodeBase64(qrCodeData.base64Image);

      if (qrCodeData.validationResponse) {
        enqueueSnackbar('Your token expired. Please eneter new one.', {
          variant: 'warning',
          anchorOrigin: {
            vertical: 'top',
            horizontal: 'right'
          },
          autoHideDuration: 2000,
          TransitionComponent: Slide
        });
      }
    }
  }, [qrCodeData]);

  return (
    <>
      <Head>
        <title>{HEADER_TITLE}</title>
      </Head>
      <TwoFactorVerificationStyles.MainContent>
        <Header />
        <TwoFactorVerificationStyles.MainWrapper maxWidth="sm">
          <TwoFactorVerificationStyles.FormWrapper
            sx={FormWrapperStyleOverride}
          >
            <TwoFactorVerificationStyles.MainTitleWrapper textAlign={'center'}>
              <TwoFactorVerificationStyles.MainTitle
                variant="h2"
                sx={MainTitleStyleOverride}
              >
                {MAIN_TITLE}
              </TwoFactorVerificationStyles.MainTitle>
              <TwoFactorVerificationStyles.Subtitle
                variant="h4"
                color="text.secondary"
                fontWeight="normal"
                sx={SubtitleStyleOverride}
              >
                {SUBTITLE}
              </TwoFactorVerificationStyles.Subtitle>
            </TwoFactorVerificationStyles.MainTitleWrapper>
            <TwoFactorVerificationStyles.QRCode
              sx={QRCodeStyleOverride}
              src={`data:image/jpeg;base64,${qrCodeBase64}`}
            />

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
                  <TwoFactorVerificationStyles.RecoveryButton
                    sx={ButtonStyleOverride}
                    color="primary"
                    onClick={handleOpenDialog}
                    type="submit"
                    fullWidth
                    size="large"
                    variant="contained"
                  >
                    {RECOVERY_BUTTON_PLACEHOLDER}
                  </TwoFactorVerificationStyles.RecoveryButton>
                </form>
              )}
            </Formik>
          </TwoFactorVerificationStyles.FormWrapper>
        </TwoFactorVerificationStyles.MainWrapper>
      </TwoFactorVerificationStyles.MainContent>

      <TwoFactorVerificationStyles.DialogWrapper
        open={openDialog}
        maxWidth="sm"
        fullWidth
        TransitionComponent={Transition}
        keepMounted
      >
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
              code: Yup.string().max(7).required(CODE_FIELD_REQUIRED_MESSAGE)
            })}
            onSubmit={async (
              _values,
              { setErrors, setStatus, setSubmitting }
            ) => {
              try {
                setSubmitting(true);
                verifyQRcode(_values.code);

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
                  onClick={handleCloseDialog}
                  sx={DialogButtonStyleOverride}
                >
                  {DIALOG_BUTTON_TEXT}
                </TwoFactorVerificationStyles.DialogButton>
              </form>
            )}
          </Formik>
        </TwoFactorVerificationStyles.DialogInnerWrapper>
      </TwoFactorVerificationStyles.DialogWrapper>
    </>
  );
}

TwoFactorVerification.getLayout = (page) => (
  <Guest>
    <BaseLayout>{page}</BaseLayout>
  </Guest>
);

export default TwoFactorVerification;
