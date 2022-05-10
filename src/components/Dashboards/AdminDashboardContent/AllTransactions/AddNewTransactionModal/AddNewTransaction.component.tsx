import { useEffect, useState } from 'react';
import { Formik } from 'formik';
import * as Yup from 'yup';

/* Hooks */
import { useSnackbar } from 'notistack';
import {
  useAddNewTransaction,
  useAPRProperty,
  useCurrency,
  useUser
} from './hooks';

/* Types */
import {
  AddNewTransactionTypes,
  ConfirmedUsersTypes,
  CurrencyListTypes
} from './AddNewTransaction.type';

/* Constants  */
import {
  ADDRESS_PLACEHOLDER,
  AMOUNT_PLACEHOLDER,
  AMOUNT_REQUIRED_MESSAGE,
  AMOUNT_VALIDATION_MESSAGE,
  APR_PLACEHOLDER,
  APR_REQUIRED_MESSAGE,
  BANNER_SUCCESS_MESSAGE,
  CHOOSE_CURRENCY_DROPDOWN_LABEL,
  CHOOSE_USER_DROPDOWN_LABEL,
  DXTA_AMOUNT_PLACEHOLDER,
  DXTA_AMOUNT_REQUIRED_MESSAGE,
  EMPTY_CONFIRMED_USERS_LIST,
  EMPTY_CURRENCY_LIST,
  MAIN_TITLE,
  REQUEST_BUTTON_PLACEHOLDER,
  SUBTITLE,
  TX_HASH_AMOUNT_PLACEHOLDER,
  TX_HASH_REQUIRED_MESSAGE,
  USD_AMOUNT_PLACEHOLDER,
  USD_AMOUNT_REQUIRED_MESSAGE
} from './AddNewTransaction.constants';

/*  Styles  */
import AddNewTransactionStyles, {
  ButtonStyleOverride,
  DialogWrapperStyleOverride,
  MainTitleStyleOverride,
  SubtitleStyleOverride
} from './AddNewTransaction.styles';
import { FormControl, InputLabel, Select, Slide } from '@mui/material';
import { ADDRESS_REQUIRED_MESSAGE } from '../../AddressPoolContent/AddressPoolTable/AddNewAddresses/AddNewAddresses.constants';

export const AddNewTransaction = ({
  isOpen,
  setIsAddNewTransaction
}: AddNewTransactionTypes) => {
  const { enqueueSnackbar } = useSnackbar();

  const [getCurrencyList, { data: currencyListData }] = useCurrency();
  const [getKYConfirmedUsers, { data: confirmedUsersData }] = useUser();
  const [getPropertyAPR, { data: APRData }] = useAPRProperty();
  const [addNewTransaction, { data: addNewTransactionData }] =
    useAddNewTransaction();

  const [open, setOpen] = useState(false);
  const [aprValue, setAprValue] = useState(0);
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
      getPropertyAPR();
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
    if (APRData) {
      setAprValue(APRData);
    }
  }, [APRData]);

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
            address: '',
            amount: 0,
            usdAmount: 0,
            dxtaAmount: 0,
            apr: 0,
            txhash: ''
          }}
          validationSchema={Yup.object().shape({
            amount: Yup.number()
              .min(0, AMOUNT_VALIDATION_MESSAGE)
              .required(AMOUNT_REQUIRED_MESSAGE),
            usdAmount: Yup.number()
              .min(0, AMOUNT_VALIDATION_MESSAGE)
              .required(USD_AMOUNT_REQUIRED_MESSAGE),
            dxtaAmount: Yup.number()
              .min(0, AMOUNT_VALIDATION_MESSAGE)
              .required(DXTA_AMOUNT_REQUIRED_MESSAGE),
            apr: Yup.number()
              .min(0, AMOUNT_VALIDATION_MESSAGE)
              .required(APR_REQUIRED_MESSAGE),
            txhash: Yup.string().required(TX_HASH_REQUIRED_MESSAGE),
            address: Yup.string().required(ADDRESS_REQUIRED_MESSAGE)
          })}
          onSubmit={async (_values, { setErrors, setSubmitting }) => {
            try {
              setSubmitting(true);
              addNewTransaction(
                selectedUser,
                selectedCurrency,
                _values.amount,
                _values.usdAmount,
                _values.dxtaAmount,
                _values.apr ? _values.apr : aprValue,
                _values.address,
                _values.txhash
              );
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
                <InputLabel htmlFor="choose_user">
                  {CHOOSE_USER_DROPDOWN_LABEL}
                </InputLabel>
                <Select
                  native
                  label={CHOOSE_USER_DROPDOWN_LABEL}
                  inputProps={{
                    name: 'choose_user'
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
              <AddNewTransactionStyles.AddressInput
                fullWidth
                label={ADDRESS_PLACEHOLDER}
                error={Boolean(touched.address && errors.address)}
                helperText={touched.address && errors.address}
                margin="normal"
                name="address"
                onBlur={handleBlur}
                onChange={handleChange}
                type="text"
                value={values.address}
                variant="outlined"
              />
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
              <AddNewTransactionStyles.AmountInput
                fullWidth
                label={USD_AMOUNT_PLACEHOLDER}
                error={Boolean(touched.usdAmount && errors.usdAmount)}
                helperText={touched.usdAmount && errors.usdAmount}
                margin="normal"
                name="usdAmount"
                onBlur={handleBlur}
                onChange={handleChange}
                type="number"
                value={values.usdAmount}
                variant="outlined"
              />
              <AddNewTransactionStyles.AmountInput
                fullWidth
                label={DXTA_AMOUNT_PLACEHOLDER}
                error={Boolean(touched.dxtaAmount && errors.dxtaAmount)}
                helperText={touched.dxtaAmount && errors.dxtaAmount}
                margin="normal"
                name="dxtaAmount"
                onBlur={handleBlur}
                onChange={handleChange}
                type="number"
                value={values.dxtaAmount}
                variant="outlined"
              />
              <AddNewTransactionStyles.AmountInput
                fullWidth
                label={APR_PLACEHOLDER}
                margin="normal"
                name="apr"
                onBlur={handleBlur}
                onChange={handleChange}
                type="number"
                value={values.apr ? values.apr : aprValue}
                variant="outlined"
              />
              <AddNewTransactionStyles.TXHashInput
                fullWidth
                label={TX_HASH_AMOUNT_PLACEHOLDER}
                error={Boolean(touched.txhash && errors.txhash)}
                helperText={touched.txhash && errors.txhash}
                margin="normal"
                name="txhash"
                onBlur={handleBlur}
                onChange={handleChange}
                type="text"
                value={values.txhash}
                variant="outlined"
              />
              <FormControl fullWidth variant="outlined" sx={{ mt: 2 }}>
                <InputLabel htmlFor="choose_currency">
                  {CHOOSE_CURRENCY_DROPDOWN_LABEL}
                </InputLabel>
                <Select
                  native
                  label={CHOOSE_CURRENCY_DROPDOWN_LABEL}
                  inputProps={{
                    name: 'choose_currency'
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
              <AddNewTransactionStyles.AddNewTransactionButton
                sx={ButtonStyleOverride}
                disabled={
                  errors.amount ||
                  selectedUser === 0 ||
                  selectedCurrency === 0 ||
                  errors.address ||
                  errors.dxtaAmount ||
                  errors.usdAmount ||
                  errors.txhash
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
              </AddNewTransactionStyles.AddNewTransactionButton>
            </form>
          )}
        </Formik>
      </AddNewTransactionStyles.DialogInnerWrapper>
    </AddNewTransactionStyles.DialogWrapper>
  );
};
