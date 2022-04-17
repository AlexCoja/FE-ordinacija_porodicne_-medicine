import { useEffect, useRef, useState } from 'react';
import {
  Box,
  Button,
  useTheme,
  Typography,
  Divider,
  alpha,
  Popover,
  Stack,
  Slide,
  Tooltip
} from '@mui/material';

// Hooks //
import { useSnackbar } from 'notistack';
import { useCryptoCurrency, usePaymentInstruction } from './hooks';
import { useSelector } from '@/store';

// Constants //
import {
  CONTRIBUTE_BUTTON_TEXT,
  CONTRIBUTE_INSTRUCTIONS,
  CONTRIBUTE_MODAL_SUBTITLE,
  CONTRIBUTE_MODAL_TITLE,
  COPY_BUTTON_LABEL,
  COPY_NOT_SUPPORTED,
  COPY_TEXT,
  EMPTY_STATE_FOR_CURRENCY
} from './Contribute.constants';

// Types //
import { CryptoCurrencyTypes } from '@/services/api/api.types';

// Assets //
import KeyboardArrowDownTwoToneIcon from '@mui/icons-material/KeyboardArrowDownTwoTone';
import BackBtnIcon from '@/public/static/images/back-btn-icon.svg';
import CopyBtnIcon from '@/public/static/images/copy-btn-icon.svg';
import CloseBtnIcon from '@/public/static/images/close-x.svg';

// Styles //
import { ContributeStyles } from './Contribute.styles';

export const Contribute = () => {
  const theme = useTheme();
  const { enqueueSnackbar } = useSnackbar();

  const [getCryptoCurrency, { data: cryptoCurrencyList }] = useCryptoCurrency();
  const [getPaymentInstruction, { data: paymentData }] =
    usePaymentInstruction();

  const kycStatus = useSelector((store) => store.kycVerified.kycStatus);
  const contributionAddress = useSelector((store) => store.userInfo.address);

  const [showContributeDropdown, setShowContributeDropdown] = useState(false);
  const [contributeKey, setContributeKey] = useState('');
  const [isOpen, setOpen] = useState(false);
  const [currencyList, setCurrencyList] = useState<CryptoCurrencyTypes>(
    EMPTY_STATE_FOR_CURRENCY
  );

  const ref = useRef<any>(null);
  const copyBtnRef = useRef();

  const handleOpen = (): void => {
    setOpen(true);
  };

  const handleClose = (): void => {
    setOpen(false);
    setShowContributeDropdown(false);
  };

  const ContributeDropdownHandler = function (e) {
    if (!showContributeDropdown) {
      if (
        e.target.value === 'Fiat' ||
        e.target.value === 'Bitcoin' ||
        e.target.value === 'Other'
      ) {
        getPaymentInstruction(
          e.target.value === 'Bitcoin' ? 'BTC' : e.target.value
        );
        setShowContributeDropdown(true);
      } else {
        setContributeKey(contributionAddress);
        setShowContributeDropdown(true);
      }
    } else {
      setShowContributeDropdown(false);
    }
  };

  const CopyKeyHandler = async function () {
    if (!navigator.clipboard) {
      await enqueueSnackbar(COPY_NOT_SUPPORTED, {
        variant: 'error',
        anchorOrigin: {
          vertical: 'bottom',
          horizontal: 'right'
        },
        autoHideDuration: 3000,
        TransitionComponent: Slide
      });
    }
    try {
      await navigator.clipboard.writeText(contributeKey);
      await enqueueSnackbar(COPY_TEXT, {
        variant: 'success',
        anchorOrigin: {
          vertical: 'bottom',
          horizontal: 'right'
        },
        autoHideDuration: 3000,
        TransitionComponent: Slide
      });
    } catch (err) {
      console.error('ERROR', err);
    }
  };

  useEffect(() => {
    getCryptoCurrency();
  }, []);

  useEffect(() => {
    if (cryptoCurrencyList) {
      setCurrencyList(cryptoCurrencyList);
    }
  }, [cryptoCurrencyList]);

  useEffect(() => {
    if (paymentData) {
      setContributeKey(paymentData.value);
    }
  }, [paymentData]);

  return (
    <>
      <Box
        sx={{
          display: { xs: 'inline-flex', md: 'inline-flex' }
        }}
      >
        <Tooltip
          title={kycStatus !== 'KycConfirmed' ? 'Please verify KYC' : ''}
          arrow
        >
          <div>
            <Button
              disabled={kycStatus !== 'KycConfirmed'}
              ref={ref}
              onClick={handleOpen}
              endIcon={
                kycStatus !== 'KycConfirmed' ? null : (
                  <KeyboardArrowDownTwoToneIcon />
                )
              }
              color="secondary"
              size="small"
              sx={{
                px: 2,
                py: '12px',
                backgroundColor: `${
                  kycStatus !== 'KycConfirmed'
                    ? '#e8e8e8'
                    : theme.colors.success.main
                }`,
                color: `white`,
                fontSize: '16px',
                '.MuiSvgIcon-root': {
                  color: 'white',
                  transition: `${theme.transitions.create(['color'])}`
                },

                '&:hover': {
                  backgroundColor: `${theme.colors.secondary.main}`,
                  color: `${theme.palette.getContrastText(
                    theme.colors.secondary.main
                  )}`,

                  '.MuiSvgIcon-root': {
                    color: `${theme.palette.getContrastText(
                      theme.colors.secondary.main
                    )}`
                  }
                }
              }}
            >
              {CONTRIBUTE_BUTTON_TEXT}
            </Button>
          </div>
        </Tooltip>
      </Box>
      <Popover
        disableScrollLock
        anchorEl={ref.current}
        onClose={handleClose}
        open={isOpen}
        anchorOrigin={{
          vertical: 'top',
          horizontal: 'left'
        }}
        transformOrigin={{
          vertical: 'top',
          horizontal: 'left'
        }}
      >
        <Box
          sx={{
            p: 2,
            background: alpha(theme.colors.alpha.black[100], 0.06)
          }}
          display="flex"
          alignItems="center"
          justifyContent="space-between"
        >
          <Box>
            <ContributeStyles.ContributeClosePopup onClick={handleClose}>
              <img src={CloseBtnIcon} />
            </ContributeStyles.ContributeClosePopup>
            <Typography
              sx={{
                pb: 0.5
              }}
              variant="h4"
            >
              {CONTRIBUTE_MODAL_TITLE}
            </Typography>
            <Typography variant="subtitle2" pr={4}>
              {CONTRIBUTE_MODAL_SUBTITLE}
            </Typography>
          </Box>
        </Box>
        <Divider />
        <Stack
          direction={{ xs: 'column', sm: 'row' }}
          divider={<Divider orientation="vertical" flexItem />}
          justifyContent="stretch"
          alignItems="stretch"
          spacing={0}
        >
          {showContributeDropdown ? (
            <ContributeStyles.ContributeCodeWrapper>
              <ContributeStyles.ContributeBackBtn
                onClick={ContributeDropdownHandler}
              >
                <img src={BackBtnIcon} alt="" />
              </ContributeStyles.ContributeBackBtn>
              <p>{CONTRIBUTE_INSTRUCTIONS}</p>
              <ContributeStyles.ContributeCodeField>
                {contributeKey}
              </ContributeStyles.ContributeCodeField>
              <ContributeStyles.ContributeCopyBtn
                ref={copyBtnRef}
                onClick={CopyKeyHandler}
              >
                {COPY_BUTTON_LABEL}
                <img src={CopyBtnIcon} alt="" />
              </ContributeStyles.ContributeCopyBtn>
            </ContributeStyles.ContributeCodeWrapper>
          ) : (
            <ContributeStyles.MenuListWrapperSecondary disablePadding>
              {currencyList.map((item) => (
                <div key={item.key}>
                  <ContributeStyles.ContributeNameBtn
                    readOnly
                    value={item.value}
                    onClick={ContributeDropdownHandler}
                  />
                </div>
              ))}
            </ContributeStyles.MenuListWrapperSecondary>
          )}
        </Stack>
        <Divider />
      </Popover>
    </>
  );
};
