import { useEffect, useState } from 'react';
import { Formik } from 'formik';
import * as Yup from 'yup';

/* Hooks */
import { useSnackbar } from 'notistack';
import { useAddNewAddress } from './hook';

/* Types */
import { AddNewAddressesTypes } from './AddNewAddresses.type';

/* Constants  */
import {
  ADDRESS_PLACEHOLDER,
  ADDRESS_REQUIRED_MESSAGE,
  BANNER_SUCCESS_MESSAGE,
  MAIN_TITLE,
  REQUEST_BUTTON_PLACEHOLDER,
  SUBTITLE
} from './AddNewAddresses.constants';

/*  Styles  */
import AddNewAddressesStyles, {
  ButtonStyleOverride,
  DialogWrapperStyleOverride,
  MainTitleStyleOverride,
  SubtitleStyleOverride
} from './AddNewAddresses.styles';
import { Slide } from '@mui/material';

export const AddNewAddresses = ({
  isOpen,
  setIsAddNewAddress
}: AddNewAddressesTypes) => {
  const { enqueueSnackbar } = useSnackbar();
  const [addNewAddresses, { data: addNewAddressesData }] = useAddNewAddress();

  const [open, setOpen] = useState(false);

  const handleOnModalClose = () => {
    setOpen(false);
    setIsAddNewAddress(false);
  };

  useEffect(() => {
    if (isOpen) {
      setOpen(true);
    }
  }, [isOpen]);

  useEffect(() => {
    if (addNewAddressesData) {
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
    }
  }, [addNewAddressesData]);

  return (
    <AddNewAddressesStyles.DialogWrapper
      open={open}
      maxWidth="sm"
      fullWidth
      keepMounted
      onClose={handleOnModalClose}
    >
      <AddNewAddressesStyles.DialogInnerWrapper sx={DialogWrapperStyleOverride}>
        <AddNewAddressesStyles.MainTitleWrapper>
          <AddNewAddressesStyles.MainTitle
            variant="h2"
            sx={MainTitleStyleOverride}
          >
            {MAIN_TITLE}
          </AddNewAddressesStyles.MainTitle>
          <AddNewAddressesStyles.Subtitle
            variant="h5"
            color="text.secondary"
            fontWeight="normal"
            sx={SubtitleStyleOverride}
          >
            {SUBTITLE}
          </AddNewAddressesStyles.Subtitle>
        </AddNewAddressesStyles.MainTitleWrapper>

        <Formik
          initialValues={{
            address: '',
            submit: null
          }}
          validationSchema={Yup.object().shape({
            address: Yup.string().max(255).required(ADDRESS_REQUIRED_MESSAGE)
          })}
          onSubmit={async (_values, { setErrors, setSubmitting }) => {
            try {
              setSubmitting(true);
              addNewAddresses(_values.address);
            } catch (err) {
              setErrors({ submit: err.message });
              setSubmitting(false);
            }
          }}
        >
          {({ handleBlur, handleChange, handleSubmit, values }) => (
            <form noValidate onSubmit={handleSubmit}>
              <AddNewAddressesStyles.AddressField
                name="address"
                onBlur={handleBlur}
                onChange={handleChange}
                value={values.address}
                placeholder={ADDRESS_PLACEHOLDER}
                maxRows={25}
                style={{
                  width: '100%',
                  paddingBottom: '30px',
                  marginBottom: '10px'
                }}
              />

              <AddNewAddressesStyles.AddNewAddressesButton
                sx={ButtonStyleOverride}
                disabled={values.address !== '' ? false : true}
                color="primary"
                type="submit"
                fullWidth
                size="large"
                variant="contained"
              >
                {REQUEST_BUTTON_PLACEHOLDER}
              </AddNewAddressesStyles.AddNewAddressesButton>
            </form>
          )}
        </Formik>
      </AddNewAddressesStyles.DialogInnerWrapper>
    </AddNewAddressesStyles.DialogWrapper>
  );
};
