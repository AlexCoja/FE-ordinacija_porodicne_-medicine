import type { ReactElement } from 'react';
import { useState, forwardRef, Ref } from 'react';

import * as Yup from 'yup';
import { Formik } from 'formik';

import {
  Card,
  CardHeader,
  Divider,
  Grid,
  List,
  ListItem,
  Slide
} from '@mui/material';

// Components //
import { TransitionProps } from '@mui/material/transitions';

// Constants //
import {
  DIALOG_BUTTON_TEXT,
  DIALOG_MAIN_TITLE,
  PASSWORD_FIELD_VALIDATION_MESSAGE,
  PASSWORD_PLACEHOLDER,
  RECOVERY_BUTTON_PLACEHOLDER,
  PASSWORD_CONFIRM_FIELD_VALIDATION_MESSAGE,
  PASSWORD_CONFIRM_FIELD_VALIDATION_MESSAGE1,
  CONFIRM_PASSWORD_PLACEHOLDER,
  OLD_PASSWORD_PLACEHOLDER,
  CHANGE_PASSWORD_HEADER
} from './changePassword.constants';
import { PASSWORD_MATCHES_REQUIREMENT_ERROR_MESSAGE } from '@/components/AuthComponents/AuthComponents.constants';

// Assets //
import CheckTwoToneIcon from '@mui/icons-material/CheckTwoTone';

// Utility //
import { useRefMounted } from 'src/hooks/useRefMounted';
import { ChangePassDashboardRoute } from '@/common/routes';
import { useChnagePassword } from './hooks';

// Styles //
import ChangePasswordStyles, {
  ButtonStyleOverride,
  DialogButtonStyleOverride,
  DialogMainTitleStyleOverride,
  DialogWrapperStyleOverride
} from './changePassword.styles';

const Transition = forwardRef(function Transition(
  props: TransitionProps & { children: ReactElement<any, any> },
  ref: Ref<unknown>
) {
  return <Slide direction="down" ref={ref} {...props} />;
});

export const ChangePassword = () => {
  const [changeOldPassword] = useChnagePassword();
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
      <Grid
        sx={{ px: 4, py: 4 }}
        container
        direction="row"
        justifyContent="center"
        alignItems="stretch"
        spacing={3}
      >
        <Grid item lg={6} xs={12}>
          <Card>
            <CardHeader title={CHANGE_PASSWORD_HEADER} />
            <Divider />
            <List>
              <ListItem
                sx={{
                  py: 2
                }}
              >
                <Formik
                  initialValues={{
                    oldPassword: '',
                    password: '',
                    passwordConfirm: '',
                    submit: null
                  }}
                  validationSchema={Yup.object({
                    oldPassword: Yup.string()
                      .min(8)
                      .max(255)
                      .required(PASSWORD_FIELD_VALIDATION_MESSAGE),
                    password: Yup.string()
                      .min(8)
                      .max(255)
                      .matches(
                        /^(?=.*[A-Za-z])(?=.*\d)(?=.*[@$!%*#?&])[A-Za-z\d@$!%*#?&]{8,}$/,
                        PASSWORD_MATCHES_REQUIREMENT_ERROR_MESSAGE
                      )
                      .required(PASSWORD_FIELD_VALIDATION_MESSAGE),
                    passwordConfirm: Yup.string()
                      .oneOf(
                        [Yup.ref('password'), null],
                        PASSWORD_CONFIRM_FIELD_VALIDATION_MESSAGE
                      )
                      .required(PASSWORD_CONFIRM_FIELD_VALIDATION_MESSAGE1)
                  })}
                  onSubmit={async (
                    _values,
                    { setErrors, setStatus, setSubmitting }
                  ) => {
                    try {
                      setSubmitting(true);
                      changeOldPassword(
                        _values.oldPassword,
                        _values.password,
                        _values.passwordConfirm
                      );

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
                      <ChangePasswordStyles.OldPassword
                        autoFocus
                        error={Boolean(
                          touched.oldPassword && errors.oldPassword
                        )}
                        fullWidth
                        margin="normal"
                        helperText={touched.oldPassword && errors.oldPassword}
                        label={OLD_PASSWORD_PLACEHOLDER}
                        name="oldPassword"
                        onBlur={handleBlur}
                        onChange={handleChange}
                        type="password"
                        value={values.oldPassword}
                        variant="outlined"
                      />
                      <ChangePasswordStyles.PasswordInput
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
                      <ChangePasswordStyles.PasswordConfirm
                        error={Boolean(
                          touched.passwordConfirm && errors.passwordConfirm
                        )}
                        fullWidth
                        margin="normal"
                        helperText={
                          touched.passwordConfirm && errors.passwordConfirm
                        }
                        label={CONFIRM_PASSWORD_PLACEHOLDER}
                        name="passwordConfirm"
                        onBlur={handleBlur}
                        onChange={handleChange}
                        type="password"
                        value={values.passwordConfirm}
                        variant="outlined"
                      />

                      <ChangePasswordStyles.RecoveryButton
                        sx={ButtonStyleOverride}
                        color="primary"
                        disabled={Boolean(
                          (touched.password && errors.password) ||
                            (touched.passwordConfirm &&
                              errors.passwordConfirm) ||
                            (touched.oldPassword && errors.oldPassword)
                        )}
                        onClick={handleOpenDialog}
                        type="submit"
                        size="large"
                        variant="contained"
                      >
                        {RECOVERY_BUTTON_PLACEHOLDER}
                      </ChangePasswordStyles.RecoveryButton>
                    </form>
                  )}
                </Formik>
              </ListItem>
            </List>
          </Card>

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
                size="large"
                variant="contained"
                onClick={handleCloseDialog}
                href={ChangePassDashboardRoute}
                sx={DialogButtonStyleOverride}
              >
                {DIALOG_BUTTON_TEXT}
              </ChangePasswordStyles.DialogButton>
            </ChangePasswordStyles.DialogInnerWrapper>
          </ChangePasswordStyles.DialogWrapper>
        </Grid>
      </Grid>
    </>
  );
};
