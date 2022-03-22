import { useRef, useState } from 'react';
import {
  Box,
  Button,
  useTheme,
  Typography,
  Divider,
  alpha,
  Popover,
  Stack,
  Slide
} from '@mui/material';

import { useSnackbar } from 'notistack';

// Constants //
import {
  CONTRIBUTE_BUTTON_TEXT,
  CONTRIBUTE_ITEMS,
  CONTRIBUTE_MODAL_SUBTITLE,
  CONTRIBUTE_MODAL_TITLE,
  COPY_BUTTON_LABEL,
  COPY_NOT_SUPPORTED,
  COPY_TEXT
} from './Contribute.constants';

// Styles //
import { ContributeStyles } from './Contribute.styles';

// Assets //
import KeyboardArrowDownTwoToneIcon from '@mui/icons-material/KeyboardArrowDownTwoTone';
import BackBtnIcon from '@/public/static/images/back-btn-icon.svg';
import CopyBtnIcon from '@/public/static/images/copy-btn-icon.svg';
import CloseBtnIcon from '@/public/static/images/close-x.svg';

export const Contribute = () => {
  const theme = useTheme();

  const ref = useRef<any>(null);
  const copyBtnRef = useRef();

  const { enqueueSnackbar } = useSnackbar();

  const [showContributeDropdown, setShowContributeDropdown] = useState(false);
  const [ContributeKey, setContributeKey] = useState('');
  const [ContributeName, setContributeName] = useState('');
  const [isOpen, setOpen] = useState(false);

  const handleOpen = (): void => {
    setOpen(true);
  };

  const handleClose = (): void => {
    setOpen(false);
  };

  const ContributeDropdownHandler = function (e) {
    if (!showContributeDropdown) {
      setShowContributeDropdown(true);
      setContributeName(
        CONTRIBUTE_ITEMS.find((item) => item.name === e.target.value).name
      );
      setContributeKey(
        CONTRIBUTE_ITEMS.find((item) => item.name === e.target.value).text
      );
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
      await navigator.clipboard.writeText(ContributeKey);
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

  return (
    <>
      <Box
        sx={{
          display: { xs: 'inline-flex', md: 'inline-flex' }
        }}
      >
        <Button
          ref={ref}
          onClick={handleOpen}
          endIcon={<KeyboardArrowDownTwoToneIcon />}
          color="secondary"
          size="small"
          sx={{
            px: 2,
            py: '12px',
            backgroundColor: '#3db505',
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
              <p>{ContributeName}</p>
              <ContributeStyles.ContributeCodeField>
                {ContributeKey}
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
              {CONTRIBUTE_ITEMS.map((item) => (
                <div key={item.text}>
                  <ContributeStyles.ContributeNameBtn
                    readOnly
                    value={item.name}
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
