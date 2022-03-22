import { useRef, useState } from 'react';
import {
  Box,
  Button,
  useTheme,
  Typography,
  MenuList,
  Divider,
  alpha,
  Popover,
  Stack,
  styled,
  Slide
} from '@mui/material';

import { useTranslation } from 'react-i18next';
import KeyboardArrowDownTwoToneIcon from '@mui/icons-material/KeyboardArrowDownTwoTone';

//Contribute
import { CONTRIBUTE_ITEMS } from './Contribute.constants';
import { ContributeStyles } from './Contribute.styles';

//Icons
import BackBtnIcon from '@/public/static/images/back-btn-icon.svg';
import CopyBtnIcon from '@/public/static/images/copy-btn-icon.svg';
import CloseBtnIcon from '@/public/static/images/close-x.svg';
import { useSnackbar } from 'notistack';

const MenuListWrapperSecondary = styled(MenuList)(
  ({ theme }) => `
  padding: ${theme.spacing(3)};
  display: grid;
  grid-template: auto / 1fr;
  @media (min-width: 500px){
    grid-template: auto / 1fr 1fr;
  }

  & .MuiMenuItem-root {
      border-radius: 50px;
      padding: ${theme.spacing(1, 1, 1, 2.5)};
      min-width: 200px;
      margin-bottom: 2px;
      position: relative;
      color: ${theme.colors.alpha.black[70]};

      &.Mui-selected,
      &:hover,
      &.MuiButtonBase-root:active {
          background: ${theme.colors.alpha.black[10]};
          color: ${theme.colors.alpha.black[100]};
      }

      &:last-child {
          margin-bottom: 0;
      }
    }
`
);

function Contribute() {
  const { t }: { t: any } = useTranslation();
  const theme = useTheme();

  const ref = useRef<any>(null);
  const [isOpen, setOpen] = useState<boolean>(false);

  const handleOpen = (): void => {
    setOpen(true);
  };

  const handleClose = (): void => {
    setOpen(false);
  };

  const { enqueueSnackbar } = useSnackbar();

  const [showContributeDropdown, setShowContributeDropdown] = useState(false);
  const [ContributeKey, setContributeKey] = useState('');
  const [ContributeName, setContributeName] = useState('');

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
  const copyBtnRef = useRef();
  const CopyKeyHandler = async function () {
    if (!navigator.clipboard) {
      alert('Copy functionality not supported');
    }
    try {
      await navigator.clipboard.writeText(ContributeKey);

      await enqueueSnackbar(
        'Entered credentials are not good. Please try again!',
        {
          variant: 'success',
          anchorOrigin: {
            vertical: 'bottom',
            horizontal: 'right'
          },
          autoHideDuration: 3000,
          TransitionComponent: Slide
        }
      );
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
          {t('Contribute')}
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
              {t('Contribute with')}
            </Typography>
            <Typography variant="subtitle2" pr={4}>
              {t('Please choose what you want to use for contribution')}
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
                Copy
                <img src={CopyBtnIcon} alt="" />
              </ContributeStyles.ContributeCopyBtn>
            </ContributeStyles.ContributeCodeWrapper>
          ) : (
            <MenuListWrapperSecondary disablePadding>
              {CONTRIBUTE_ITEMS.map((item) => (
                <div key={item.text}>
                  <ContributeStyles.ContributeNameBtn
                    readOnly
                    value={item.name}
                    onClick={ContributeDropdownHandler}
                  />
                </div>
              ))}
            </MenuListWrapperSecondary>
          )}
        </Stack>
        <Divider />
      </Popover>
    </>
  );
}

export default Contribute;
