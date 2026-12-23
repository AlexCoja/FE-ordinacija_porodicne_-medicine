import { useEffect, useState } from 'react';
import { Formik } from 'formik';
import * as Yup from 'yup';
import { useMutation, useQuery } from '@apollo/client';

/* Hooks */
import { useSnackbar } from 'notistack';

/* Types */
import { AddUserProps, RoleType } from './types';

/* Constants  */
import {
  BANNER_SUCCESS_MESSAGE,
  CHOOSE_ROLE_DROPDOWN_LABEL,
  EMAIL_PLACEHOLDER,
  FIRST_NAME_PLACEHOLDER,
  PASSWORD_PLACEHOLDER,
  MAIN_TITLE,
  EMPTY_LIST,
  LAST_NAME_PLACEHOLDER,
  SUBMIT_BUTTON_PLACEHOLDER,
  SUBTITLE,
  REQUIRED_FIELD_VALIDATION
} from './constants';

/*  Styles  */
import NewUserStyles, {
  ButtonStyleOverride,
  DialogWrapperStyleOverride,
  MainTitleStyleOverride,
  SubtitleStyleOverride
} from './styles';
import {
  Box,
  Checkbox,
  FormControl,
  InputLabel,
  Select,
  Slide,
  Typography
} from '@mui/material';
import GET_ROLES from '@/graphql/queries/getRoles';
import CREATE_USER from '@/graphql/mutations/createUser';
import { getRoleLabel } from '@/constants/roles';

export const AddUser = ({ isOpen, setIsNewUser }: AddUserProps) => {
  const { enqueueSnackbar } = useSnackbar();

  const { data: roleData } = useQuery(GET_ROLES, {
    fetchPolicy: 'no-cache'
  });

  const [createUser] = useMutation(CREATE_USER, {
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
  const [roles, setRoles] = useState<RoleType[]>([EMPTY_LIST]);
  const [isUserActive, setIsUserActive] = useState(true);

  const [selectedRole, setSelectedRole] = useState<RoleType>(EMPTY_LIST);

  const handleOnModalClose = () => {
    setOpen(false);
    setIsNewUser(false);
  };

  const handleRoleChange = (e) => {
    setSelectedRole(e.target.value);
  };

  useEffect(() => {
    if (isOpen) {
      setOpen(true);
    }
  }, [isOpen]);

  useEffect(() => {
    if (roleData?.roles.length) {
      setRoles(roleData.roles);
    }
  }, [roleData]);

  return (
    <NewUserStyles.DialogWrapper
      open={open}
      maxWidth="sm"
      fullWidth
      keepMounted
      onClose={handleOnModalClose}
    >
      <NewUserStyles.DialogInnerWrapper sx={DialogWrapperStyleOverride}>
        <NewUserStyles.MainTitleWrapper>
          <NewUserStyles.MainTitle variant="h2" sx={MainTitleStyleOverride}>
            {MAIN_TITLE}
          </NewUserStyles.MainTitle>
          <NewUserStyles.Subtitle
            variant="h5"
            color="text.secondary"
            fontWeight="normal"
            sx={SubtitleStyleOverride}
          >
            {SUBTITLE}
          </NewUserStyles.Subtitle>
        </NewUserStyles.MainTitleWrapper>

        <Formik
          initialValues={{
            firstName: '',
            lastName: '',
            email: '',
            password: '',
            isActive: true
          }}
          validationSchema={Yup.object().shape({
            firstName: Yup.string().required(REQUIRED_FIELD_VALIDATION),
            lastName: Yup.string().required(REQUIRED_FIELD_VALIDATION),
            email: Yup.string()
              .email('Enter a valid email address')
              .max(255)
              .required(REQUIRED_FIELD_VALIDATION),
            password: Yup.string().max(255).required(REQUIRED_FIELD_VALIDATION),
            isActive: Yup.bool().required(REQUIRED_FIELD_VALIDATION)
          })}
          onSubmit={async (_values, { setSubmitting }) => {
            try {
              setSubmitting(true);
              console.log(selectedRole);
              createUser({
                variables: {
                  firstName: _values.firstName,
                  lastName: _values.lastName,
                  email: _values.email,
                  password: _values.password,
                  roleId: selectedRole,
                  isActive: isUserActive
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
              <FormControl fullWidth variant="outlined" sx={{ mt: 2 }}>
                <InputLabel htmlFor="select_role">
                  {CHOOSE_ROLE_DROPDOWN_LABEL}
                </InputLabel>
                <Select
                  native
                  label={CHOOSE_ROLE_DROPDOWN_LABEL}
                  inputProps={{
                    name: 'select_role'
                  }}
                  onChange={(e) => handleRoleChange(e)}
                >
                  <option aria-label="None" value="" />
                  {roles.map((role) => {
                    return (
                      <option value={role.id} key={role.id}>
                        {getRoleLabel(role.name)}
                      </option>
                    );
                  })}
                </Select>
              </FormControl>

              <NewUserStyles.Input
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
              <NewUserStyles.Input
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

              <NewUserStyles.Input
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

              <NewUserStyles.Input
                fullWidth
                label={PASSWORD_PLACEHOLDER}
                error={Boolean(touched.password && errors.password)}
                helperText={touched.password && errors.password}
                margin="normal"
                name="password"
                onBlur={handleBlur}
                onChange={handleChange}
                type="password"
                value={values.password}
                variant="outlined"
              />

              <Box
                display="flex"
                sx={{
                  mb: { xs: 2, sm: 0 }
                }}
                alignItems="center"
              >
                <Typography variant="h5">
                  {'Is this user active in the system?'}
                </Typography>
                <Checkbox
                  checked={isUserActive}
                  onChange={() => setIsUserActive(!isUserActive)}
                  color="success"
                />
              </Box>

              <NewUserStyles.AddNewUserButton
                sx={ButtonStyleOverride}
                disabled={
                  errors.firstName ||
                  errors.lastName ||
                  errors.email ||
                  errors.password ||
                  errors.isActive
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
              </NewUserStyles.AddNewUserButton>
            </form>
          )}
        </Formik>
      </NewUserStyles.DialogInnerWrapper>
    </NewUserStyles.DialogWrapper>
  );
};
