import { useEffect, useState } from 'react';
import { Formik } from 'formik';
import * as Yup from 'yup';
import { useMutation } from '@apollo/client';

/* Hooks */
import { useSnackbar } from 'notistack';

/* Types */
import { AddPatientProps } from './types';
import CREATE_PATIENT from '@/graphql/mutations/createPatient';

/* Constants  */
import {
  BANNER_SUCCESS_MESSAGE,
  PHONE_NUMBER_PLACEHOLDER,
  DATE_OF_BIRTH_PLACEHOLDER,
  FIRST_NAME_PLACEHOLDER,
  NATIONAL_ID_PLACEHOLDER,
  MAIN_TITLE,
  LAST_NAME_PLACEHOLDER,
  SUBMIT_BUTTON_PLACEHOLDER,
  SUBTITLE,
  VALIDATION_MESSAGE
} from './constants';

/*  Styles  */
import NewAppointmentStyles, {
  ButtonStyleOverride,
  DialogWrapperStyleOverride,
  MainTitleStyleOverride,
  SubtitleStyleOverride
} from './styles';
import { Box, Checkbox, Slide, Typography } from '@mui/material';

export const AddPatient = ({ isOpen, setIsNewPatient }: AddPatientProps) => {
  const { enqueueSnackbar } = useSnackbar();
  const [isActive, setIsActive] = useState(true);

  const [createPatient] = useMutation(CREATE_PATIENT, {
    onCompleted: () => {
      enqueueSnackbar(BANNER_SUCCESS_MESSAGE, {
        variant: 'success',
        anchorOrigin: {
          vertical: 'bottom',
          horizontal: 'right'
        },
        autoHideDuration: 3000,
        TransitionComponent: Slide
      });

      setOpen(false);
      setTimeout(() => {
        window.location.reload();
      }, 800);
    },
    onError: (error) => {
      enqueueSnackbar(error.message, {
        variant: 'error',
        anchorOrigin: {
          vertical: 'bottom',
          horizontal: 'right'
        },
        autoHideDuration: 3000,
        TransitionComponent: Slide
      });
    }
  });

  const [open, setOpen] = useState(false);

  const handleOnModalClose = () => {
    setOpen(false);
    setIsNewPatient(false);
  };

  useEffect(() => {
    if (isOpen) {
      setOpen(true);
    }
  }, [isOpen]);

  return (
    <NewAppointmentStyles.DialogWrapper
      open={open}
      maxWidth="sm"
      fullWidth
      keepMounted
      onClose={handleOnModalClose}
    >
      <NewAppointmentStyles.DialogInnerWrapper sx={DialogWrapperStyleOverride}>
        <NewAppointmentStyles.MainTitleWrapper>
          <NewAppointmentStyles.MainTitle
            variant="h2"
            sx={MainTitleStyleOverride}
          >
            {MAIN_TITLE}
          </NewAppointmentStyles.MainTitle>
          <NewAppointmentStyles.Subtitle
            variant="h5"
            color="text.secondary"
            fontWeight="normal"
            sx={SubtitleStyleOverride}
          >
            {SUBTITLE}
          </NewAppointmentStyles.Subtitle>
        </NewAppointmentStyles.MainTitleWrapper>

        <Formik
          initialValues={{
            firstName: '',
            lastName: '',
            nationalId: '',
            dateOfBirth: '',
            phoneNumber: ''
          }}
          validationSchema={Yup.object().shape({
            firstName: Yup.string().required(VALIDATION_MESSAGE),
            lastName: Yup.string().required(VALIDATION_MESSAGE),
            nationalId: Yup.string().required(VALIDATION_MESSAGE),
            dateOfBirth: Yup.string().required(VALIDATION_MESSAGE),
            phoneNumber: Yup.string().required(VALIDATION_MESSAGE)
          })}
          onSubmit={async (_values, { setSubmitting }) => {
            try {
              setSubmitting(true);
              createPatient({
                variables: {
                  firstName: _values.firstName,
                  lastName: _values.lastName,
                  nationalId: _values.nationalId,
                  dateOfBirth: _values.dateOfBirth,
                  phoneNumber: _values.phoneNumber,
                  isActive: isActive
                }
              });
            } catch (err) {
              setSubmitting(false);
            }
          }}
        >
          {({
            handleBlur,
            handleChange,
            handleSubmit,
            values,
            touched,
            errors
          }) => (
            <form noValidate onSubmit={handleSubmit}>
              <NewAppointmentStyles.Input
                fullWidth
                label={FIRST_NAME_PLACEHOLDER}
                error={Boolean(touched.firstName && errors.firstName)}
                helperText={touched.firstName && errors.firstName}
                margin="normal"
                name="firstName"
                onBlur={handleBlur}
                onChange={handleChange}
                type="text"
                value={values.firstName}
                variant="outlined"
              />

              <NewAppointmentStyles.Input
                fullWidth
                label={LAST_NAME_PLACEHOLDER}
                error={Boolean(touched.lastName && errors.lastName)}
                helperText={touched.lastName && errors.lastName}
                margin="normal"
                name="lastName"
                onBlur={handleBlur}
                onChange={handleChange}
                type="text"
                value={values.lastName}
                variant="outlined"
              />

              <NewAppointmentStyles.Input
                fullWidth
                label={NATIONAL_ID_PLACEHOLDER}
                error={Boolean(touched.nationalId && errors.nationalId)}
                helperText={touched.nationalId && errors.nationalId}
                margin="normal"
                name="nationalId"
                onBlur={handleBlur}
                onChange={handleChange}
                type="text"
                value={values.nationalId}
                variant="outlined"
              />

              <NewAppointmentStyles.Input
                fullWidth
                label={DATE_OF_BIRTH_PLACEHOLDER}
                error={Boolean(touched.dateOfBirth && errors.dateOfBirth)}
                helperText={touched.dateOfBirth && errors.dateOfBirth}
                margin="normal"
                name="dateOfBirth"
                onBlur={handleBlur}
                onChange={handleChange}
                type="text"
                value={values.dateOfBirth}
                variant="outlined"
              />

              <NewAppointmentStyles.Input
                fullWidth
                label={PHONE_NUMBER_PLACEHOLDER}
                error={Boolean(touched.phoneNumber && errors.phoneNumber)}
                helperText={touched.phoneNumber && errors.phoneNumber}
                margin="normal"
                name="phoneNumber"
                onBlur={handleBlur}
                onChange={handleChange}
                type="text"
                value={values.phoneNumber}
                variant="outlined"
              />

              <Box
                display="flex"
                sx={{
                  mb: { xs: 2, sm: 0 }
                }}
                alignItems="center"
              >
                <Typography variant="h5">{'Is this person active?'}</Typography>
                <Checkbox
                  checked={isActive}
                  onChange={() => setIsActive(!isActive)}
                  color="success"
                />
              </Box>

              <NewAppointmentStyles.AddNewTransactionButton
                sx={ButtonStyleOverride}
                disabled={
                  errors.firstName ||
                  errors.lastName ||
                  errors.nationalId ||
                  errors.dateOfBirth ||
                  errors.phoneNumber
                    ? true
                    : false
                }
                color="primary"
                type="submit"
                fullWidth
                size="large"
                variant="contained"
              >
                {SUBMIT_BUTTON_PLACEHOLDER}
              </NewAppointmentStyles.AddNewTransactionButton>
            </form>
          )}
        </Formik>
      </NewAppointmentStyles.DialogInnerWrapper>
    </NewAppointmentStyles.DialogWrapper>
  );
};
