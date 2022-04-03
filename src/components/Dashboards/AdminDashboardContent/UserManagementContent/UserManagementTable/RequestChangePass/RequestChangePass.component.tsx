import { useEffect, useState } from 'react';
import { Formik } from 'formik';

/* Hooks */
import { useChangeUserPass } from '../hooks';
import { useSnackbar } from 'notistack';

/* Types */
import { RequestChangePassType } from './RequestChangePass.type';

/* Constants  */
import {
  BANNER_SUCCESS_MESSAGE,
  EMAIL_PLACEHOLDER,
  MAIN_TITLE,
  REQUEST_BUTTON_PLACEHOLDER,
  SUBTITLE
} from './RequestChangePass.constants';

/*  Styles  */
import RequestChangePasswordStyles, {
  ButtonStyleOverride,
  DialogWrapperStyleOverride,
  MainTitleStyleOverride,
  SubtitleStyleOverride
} from './RequestChangePass.styles';
import { Slide } from '@mui/material';

export const RequestChangePassword = ({
  isOpen,
  userEmail,
  setChangePassEmail
}: RequestChangePassType) => {
  const { enqueueSnackbar } = useSnackbar();
  const [requestChangePass, { data: requestChangePassData }] =
    useChangeUserPass();

  const [open, setOpen] = useState(false);

  const onSumbitHanlder = () => {
    requestChangePass(userEmail);
  };

  const handleOnModalClose = () => {
    setOpen(false);
    setChangePassEmail('');
  };

  useEffect(() => {
    if (isOpen) {
      setOpen(true);
    }
  }, [isOpen]);

  useEffect(() => {
    if (requestChangePassData) {
      setOpen(false);
      setChangePassEmail('');

      enqueueSnackbar(BANNER_SUCCESS_MESSAGE, {
        variant: 'success',
        anchorOrigin: {
          vertical: 'bottom',
          horizontal: 'right'
        },
        autoHideDuration: 3000,
        TransitionComponent: Slide
      });
    }
  }, [requestChangePassData]);

  return (
    <RequestChangePasswordStyles.DialogWrapper
      open={open}
      maxWidth="sm"
      fullWidth
      keepMounted
      onClose={handleOnModalClose}
    >
      <RequestChangePasswordStyles.DialogInnerWrapper
        sx={DialogWrapperStyleOverride}
      >
        <RequestChangePasswordStyles.MainTitleWrapper>
          <RequestChangePasswordStyles.MainTitle
            variant="h2"
            sx={MainTitleStyleOverride}
          >
            {MAIN_TITLE}
          </RequestChangePasswordStyles.MainTitle>
          <RequestChangePasswordStyles.Subtitle
            variant="h5"
            color="text.secondary"
            fontWeight="normal"
            sx={SubtitleStyleOverride}
          >
            {SUBTITLE}
          </RequestChangePasswordStyles.Subtitle>
        </RequestChangePasswordStyles.MainTitleWrapper>

        <Formik
          initialValues={{
            email: '',
            submit: null
          }}
          onSubmit={async (_values, { setErrors, setSubmitting }) => {
            try {
              setSubmitting(true);
            } catch (err) {
              setErrors({ submit: err.message });
              setSubmitting(false);
            }
          }}
        >
          {({ handleBlur, handleChange, handleSubmit }) => (
            <form noValidate onSubmit={handleSubmit}>
              <RequestChangePasswordStyles.EmailInput
                fullWidth
                label={EMAIL_PLACEHOLDER}
                margin="normal"
                name="email"
                onBlur={handleBlur}
                onChange={handleChange}
                type="email"
                defaultValue={userEmail}
                variant="outlined"
              />

              <RequestChangePasswordStyles.RecoveryButton
                sx={ButtonStyleOverride}
                color="primary"
                onClick={onSumbitHanlder}
                type="submit"
                fullWidth
                size="large"
                variant="contained"
              >
                {REQUEST_BUTTON_PLACEHOLDER}
              </RequestChangePasswordStyles.RecoveryButton>
            </form>
          )}
        </Formik>
      </RequestChangePasswordStyles.DialogInnerWrapper>
    </RequestChangePasswordStyles.DialogWrapper>
  );
};
