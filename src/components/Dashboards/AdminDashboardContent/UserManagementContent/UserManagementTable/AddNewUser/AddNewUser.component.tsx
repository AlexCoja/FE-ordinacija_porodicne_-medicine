import { useEffect, useState } from 'react';
import router from 'next/router';
import { Formik } from 'formik';
import * as Yup from 'yup';

/* Hooks */
import { useSnackbar } from 'notistack';
import { useAddNewUser } from '../hooks';

/* Types */
import { AddNewUserTypes } from './AddNewUser.type';

/* Constants  */
import {
  BANNER_SUCCESS_MESSAGE,
  CHOOSE_ROLE_DROPDOWN_LABEL,
  DROPDOWN_OPTION_1,
  DROPDOWN_OPTION_2,
  DROPDOWN_OPTION_3,
  EMAIL_PLACEHOLDER,
  EMAIL_REQUIRED_MESSAGE,
  EMAIL_VALIDATION_MESSAGE,
  MAIN_TITLE,
  REQUEST_BUTTON_PLACEHOLDER,
  SUBTITLE
} from './AddNewUser.constants';
import { AdminUserManagementRoute } from '@/common/routes';

/*  Styles  */
import AddNewUserStyles, {
  ButtonStyleOverride,
  DialogWrapperStyleOverride,
  MainTitleStyleOverride,
  SubtitleStyleOverride
} from './AddNewUser.styles';
import { FormControl, InputLabel, Select, Slide } from '@mui/material';

export const AddNewUser = ({ isOpen, setIsAddNewUser }: AddNewUserTypes) => {
  const { enqueueSnackbar } = useSnackbar();
  const [addNewUser, { data: addNewUserData }] = useAddNewUser();

  const [open, setOpen] = useState(false);
  const [selectedRole, setSelectedRole] = useState(0);

  const handleOnModalClose = () => {
    setOpen(false);
    setIsAddNewUser(false);
  };

  const handleOnChange = (e) => {
    setSelectedRole(e.target.value);
  };

  useEffect(() => {
    if (isOpen) {
      setOpen(true);
    }
  }, [isOpen]);

  useEffect(() => {
    if (addNewUserData) {
      setOpen(false);
      setIsAddNewUser(false);
      router.push(AdminUserManagementRoute);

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
  }, [addNewUserData]);

  return (
    <AddNewUserStyles.DialogWrapper
      open={open}
      maxWidth="sm"
      fullWidth
      keepMounted
      onClose={handleOnModalClose}
    >
      <AddNewUserStyles.DialogInnerWrapper sx={DialogWrapperStyleOverride}>
        <AddNewUserStyles.MainTitleWrapper>
          <AddNewUserStyles.MainTitle variant="h2" sx={MainTitleStyleOverride}>
            {MAIN_TITLE}
          </AddNewUserStyles.MainTitle>
          <AddNewUserStyles.Subtitle
            variant="h5"
            color="text.secondary"
            fontWeight="normal"
            sx={SubtitleStyleOverride}
          >
            {SUBTITLE}
          </AddNewUserStyles.Subtitle>
        </AddNewUserStyles.MainTitleWrapper>

        <Formik
          initialValues={{
            email: '',
            submit: null
          }}
          validationSchema={Yup.object().shape({
            email: Yup.string()
              .email(EMAIL_VALIDATION_MESSAGE)
              .max(255)
              .required(EMAIL_REQUIRED_MESSAGE)
          })}
          onSubmit={async (_values, { setErrors, setSubmitting }) => {
            try {
              setSubmitting(true);
              addNewUser(_values.email, selectedRole);
            } catch (err) {
              setErrors({ submit: err.message });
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
              <AddNewUserStyles.EmailInput
                fullWidth
                label={EMAIL_PLACEHOLDER}
                error={Boolean(touched.email && errors.email)}
                helperText={touched.email && errors.email}
                margin="normal"
                name="email"
                onBlur={handleBlur}
                onChange={handleChange}
                type="email"
                value={values.email}
                variant="outlined"
              />

              <FormControl fullWidth variant="outlined" sx={{ mt: 2 }}>
                <InputLabel htmlFor="choose_role">
                  {CHOOSE_ROLE_DROPDOWN_LABEL}
                </InputLabel>
                <Select
                  native
                  label={CHOOSE_ROLE_DROPDOWN_LABEL}
                  inputProps={{
                    name: 'choose_role'
                  }}
                  onChange={handleOnChange}
                >
                  <option aria-label="None" value="" />
                  <option value={2}>{DROPDOWN_OPTION_1}</option>
                  <option value={3}>{DROPDOWN_OPTION_3}</option>
                  <option value={1}>{DROPDOWN_OPTION_2}</option>
                </Select>
              </FormControl>

              <AddNewUserStyles.AddNewUserButton
                sx={ButtonStyleOverride}
                disabled={errors.email || selectedRole === 0 ? true : false}
                color="primary"
                type="submit"
                fullWidth
                size="large"
                variant="contained"
              >
                {REQUEST_BUTTON_PLACEHOLDER}
              </AddNewUserStyles.AddNewUserButton>
            </form>
          )}
        </Formik>
      </AddNewUserStyles.DialogInnerWrapper>
    </AddNewUserStyles.DialogWrapper>
  );
};
