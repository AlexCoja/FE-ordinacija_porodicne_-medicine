import { useEffect, useState } from 'react';
import { Formik } from 'formik';
import * as Yup from 'yup';

/* Hooks */
import { useSnackbar } from 'notistack';
import { useAddNewTransaction, useCurrency, useUser } from './hook';

/* Types */
import {
  AddNewTransactionTypes,
  ConfirmedUsersTypes,
  CurrencyListTypes
} from './AddNewTransaction.type';

/* Constants  */
import {
  AMOUNT_PLACEHOLDER,
  AMOUNT_REQUIRED_MESSAGE,
  AMOUNT_VALIDATION_MESSAGE,
  BANNER_SUCCESS_MESSAGE,
  CHOOSE_CURRENCY_DROPDOWN_LABEL,
  CHOOSE_USER_DROPDOWN_LABEL,
  EMPTY_CONFIRMED_USERS_LIST,
  EMPTY_CURRENCY_LIST,
  MAIN_TITLE,
  REQUEST_BUTTON_PLACEHOLDER,
  SUBTITLE
} from './AddNewTransaction.constants';

/*  Styles  */
import AddNewTransactionStyles, {
  ButtonStyleOverride,
  DialogWrapperStyleOverride,
  MainTitleStyleOverride,
  SubtitleStyleOverride
} from './AddNewTransaction.styles';
import { FormControl, InputLabel, Select, Slide } from '@mui/material';

export const AddNewTransaction = ({
  isOpen,
  setIsAddNewTransaction
}: AddNewTransactionTypes) => {
  const { enqueueSnackbar } = useSnackbar();

  const [getCurrencyList, { data: currencyListData }] = useCurrency();
  const [getKYConfirmedUsers, { data: confirmedUsersData }] = useUser();
  const [addNewTransaction, { data: addNewTransactionData }] =
    useAddNewTransaction();

  const [open, setOpen] = useState(false);
  const [currencyList, setCurrencyList] = useState<CurrencyListTypes>([
    EMPTY_CURRENCY_LIST
  ]);
  const [confirmedUsers, setConfirmedUsers] = useState<ConfirmedUsersTypes>([
    EMPTY_CONFIRMED_USERS_LIST
  ]);

  const [selectedCurrency, setSelectedCurrency] = useState(0);
  const [selectedUser, setSelectedUser] = useState(0);

  const handleOnModalClose = () => {
    setOpen(false);
    setIsAddNewTransaction(false);
  };

  const handleCurrencyChange = (e) => {
    setSelectedCurrency(e.target.value);
  };

  const handleUserChange = (e) => {
    setSelectedUser(e.target.value);
  };

  useEffect(() => {
    if (isOpen) {
      setOpen(true);
      getCurrencyList();
      getKYConfirmedUsers();
    }
  }, [isOpen]);

  useEffect(() => {
    if (currencyListData) {
      const filteredList: CurrencyListTypes = [{ key: '', value: '' }];

      currencyListData.filter((item) => {
        if (item.value !== 'BTC' && item.value !== 'Other') {
          filteredList.push(item);
        }
      });

      setCurrencyList(filteredList);
    }
  }, [currencyListData]);

  useEffect(() => {
    if (confirmedUsersData) {
      setConfirmedUsers(confirmedUsersData);
    }
  }, [confirmedUsersData]);

  useEffect(() => {
    if (addNewTransactionData) {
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
  }, [addNewTransactionData]);

  return (
    <AddNewTransactionStyles.DialogWrapper
      open={open}
      maxWidth="sm"
      fullWidth
      keepMounted
      onClose={handleOnModalClose}
    >
      <AddNewTransactionStyles.DialogInnerWrapper
        sx={DialogWrapperStyleOverride}
      >
        <AddNewTransactionStyles.MainTitleWrapper>
          <AddNewTransactionStyles.MainTitle
            variant="h2"
            sx={MainTitleStyleOverride}
          >
            {MAIN_TITLE}
          </AddNewTransactionStyles.MainTitle>
          <AddNewTransactionStyles.Subtitle
            variant="h5"
            color="text.secondary"
            fontWeight="normal"
            sx={SubtitleStyleOverride}
          >
            {SUBTITLE}
          </AddNewTransactionStyles.Subtitle>
        </AddNewTransactionStyles.MainTitleWrapper>

        <Formik
          initialValues={{
            submit: null,
            amount: 0
          }}
          validationSchema={Yup.object().shape({
            amount: Yup.number()
              .min(0, AMOUNT_VALIDATION_MESSAGE)
              .required(AMOUNT_REQUIRED_MESSAGE)
          })}
          onSubmit={async (_values, { setErrors, setSubmitting }) => {
            try {
              setSubmitting(true);
              addNewTransaction(selectedUser, _values.amount, selectedCurrency);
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
              <FormControl fullWidth variant="outlined" sx={{ mt: 2 }}>
                <InputLabel htmlFor="choose_role">
                  {CHOOSE_USER_DROPDOWN_LABEL}
                </InputLabel>
                <Select
                  native
                  label={CHOOSE_USER_DROPDOWN_LABEL}
                  inputProps={{
                    name: 'choose_role'
                  }}
                  onChange={handleUserChange}
                >
                  <option aria-label="None" value="" />
                  {confirmedUsers.map((user) => {
                    return (
                      <option value={user.key} key={user.key}>
                        {user.value}
                      </option>
                    );
                  })}
                </Select>
              </FormControl>
              <AddNewTransactionStyles.AmountInput
                fullWidth
                label={AMOUNT_PLACEHOLDER}
                error={Boolean(touched.amount && errors.amount)}
                helperText={touched.amount && errors.amount}
                margin="normal"
                name="amount"
                onBlur={handleBlur}
                onChange={handleChange}
                type="number"
                value={values.amount}
                variant="outlined"
              />
              <FormControl fullWidth variant="outlined" sx={{ mt: 2 }}>
                <InputLabel htmlFor="choose_role">
                  {CHOOSE_CURRENCY_DROPDOWN_LABEL}
                </InputLabel>
                <Select
                  native
                  label={CHOOSE_CURRENCY_DROPDOWN_LABEL}
                  inputProps={{
                    name: 'choose_role'
                  }}
                  onChange={handleCurrencyChange}
                >
                  {currencyList.map((currencyItem) => {
                    return (
                      <option value={currencyItem.key} key={currencyItem.key}>
                        {currencyItem.value}
                      </option>
                    );
                  })}
                </Select>
              </FormControl>
              <AddNewTransactionStyles.AddNewUserButton
                sx={ButtonStyleOverride}
                disabled={
                  errors.amount || selectedUser === 0 || selectedCurrency === 0
                    ? true
                    : false
                }
                color="primary"
                type="submit"
                fullWidth
                size="large"
                variant="contained"
              >
                {REQUEST_BUTTON_PLACEHOLDER}
              </AddNewTransactionStyles.AddNewUserButton>
            </form>
          )}
        </Formik>
      </AddNewTransactionStyles.DialogInnerWrapper>
    </AddNewTransactionStyles.DialogWrapper>
  );
};
