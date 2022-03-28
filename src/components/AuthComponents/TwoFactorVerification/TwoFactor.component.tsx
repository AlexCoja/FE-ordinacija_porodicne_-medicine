import { ReactElement, useEffect } from 'react';
import { useState, forwardRef, Ref } from 'react';
import router from 'next/router';
import * as Yup from 'yup';
import { Formik } from 'formik';
import Head from 'next/head';

// Components //
import { TransitionProps } from '@mui/material/transitions';
import { Header } from '@/components/Home/Header';

// Constants //
import { AdminDashboardRoute, UserDashboardRoute } from '@/common/routes';
import {
  CODE_FIELD_REQUIRED_MESSAGE,
  CODE_PLACEHOLDER,
  DIALOG_BUTTON_TEXT,
  DIALOG_MAIN_TITLE,
  DIALOG_SUBTITLE,
  GOOGLE_AUTH_LINK,
  HEADER_TITLE,
  MAIN_TITLE,
  RECOVERY_BUTTON_PLACEHOLDER,
  SUBTITLE1,
  SUBTITLE2,
  SUBTITLE3
} from './twoFactor.constants';

// Utility //
import { useRefMounted } from 'src/hooks/useRefMounted';
import { useSnackbar } from 'notistack';
import { useTwoFactorValidation, useVerifyQRCode } from './hooks';

// Styles //
import { CircularProgress, Link, Slide } from '@mui/material';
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
import { useSelector } from '@/store';

const Transition = forwardRef(function Transition(
  props: TransitionProps & { children: ReactElement<any, any> },
  ref: Ref<unknown>
) {
  return <Slide direction="down" ref={ref} {...props} />;
});

export const TwoFactorVerification = () => {
  const isMountedRef = useRefMounted();
  const { enqueueSnackbar } = useSnackbar();
  const isQRScaned = useSelector((store) => store.userInfo.isQRCodeScaned);

  const [getQRCode, { data: qrCodeData }] = useTwoFactorValidation();
  const [verifyQRcode, { data: verifyData, error: verifyError }] =
    useVerifyQRCode();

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
    if (isQRScaned) { //TODO: Adapt per JWT parametar.
      setOpenDialog(true);
    } else {
      getQRCode();
    }
  }, [isQRScaned]);

  useEffect(() => {
    if (qrCodeData) {
      setQrCodeBase64(qrCodeData.qrImage);
    }
  }, [qrCodeData]);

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
        if (verifyData.currentUser.role === 'Admin') {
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
                {SUBTITLE1}

                <Link target={'_blank'} href={GOOGLE_AUTH_LINK}>
                  {SUBTITLE2}
                </Link>

                {SUBTITLE3}
              </TwoFactorVerificationStyles.Subtitle>
            </TwoFactorVerificationStyles.MainTitleWrapper>
            <TwoFactorVerificationStyles.QRCode
              sx={QRCodeStyleOverride}
              src={qrCodeBase64}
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
};
