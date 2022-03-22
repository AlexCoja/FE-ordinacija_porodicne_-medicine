import { useRef, useState } from 'react';
import {
  Box,
  Button,
  useTheme,
  Typography,
  MenuList,
  Divider,
  MenuItem,
  ListItemText,
  alpha,
  Popover,
  Stack,
  styled
} from '@mui/material';

import { useTranslation } from 'react-i18next';
import KeyboardArrowDownTwoToneIcon from '@mui/icons-material/KeyboardArrowDownTwoTone';
import ChevronRightTwoToneIcon from '@mui/icons-material/ChevronRightTwoTone';
import { CONTRIBUTE_ITEMS } from './Menu.constants';
import { MenuStyles } from './Menu.styles';
import { MenuProps } from './Menu.types';
import BackBtnIcon from '@/public/static/images/back-btn-icon.svg';
import CopyBtnIcon from '@/public/static/images/copy-btn-icon.svg';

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

function HeaderMenu({ contributionKey }: MenuProps) {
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

  const [ShowCopyModal, setShowCopyModal] = useState(false);
  const [CurrentAddress, setCurrentAddress] = useState('');
  const [CurrentName, setCurrenName] = useState('');

  const showMenuCopyCode = function (e) {
    if (!ShowCopyModal) {
      setShowCopyModal(true);
      console.log(e.target);
      console.log(e.currentTarget);
      setCurrenName(e.target.value);
      setCurrentAddress(
        CONTRIBUTE_ITEMS.find((item) => item.name === e.target.value).text
      );
    } else {
      setShowCopyModal(false);
    }
  };

  const CopyKeyHandler = function () {
    navigator.clipboard.writeText(CurrentAddress);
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
            // mr: 1,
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
            <Typography
              sx={{
                pb: 0.5
              }}
              variant="h4"
            >
              {t('Contribute with')}
            </Typography>
            <Typography noWrap variant="subtitle2">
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
          {ShowCopyModal ? (
            <MenuStyles.ContributeCodeWrapper>
              <MenuStyles.BackBtn onClick={showMenuCopyCode}>
                <img src={BackBtnIcon} alt="" />
              </MenuStyles.BackBtn>
              <p>{CurrentName}</p>
              <MenuStyles.ContributeCodeField>
                {CurrentAddress}
              </MenuStyles.ContributeCodeField>
              <MenuStyles.ContributeCopyBtn onClick={CopyKeyHandler}>
                Copy
                <img src={CopyBtnIcon} alt="" />
              </MenuStyles.ContributeCopyBtn>
            </MenuStyles.ContributeCodeWrapper>
          ) : (
            <MenuListWrapperSecondary disablePadding>
              {CONTRIBUTE_ITEMS.map((item) => (
                <div key={item.text}>
                  {/* <input readOnly value={item.text} /> */}
                  <MenuStyles.ContributeNameBtn
                    type="text"
                    readOnly
                    value={item.name}
                    onClick={showMenuCopyCode}
                  />

                  {/* <MenuItem onClick={showMenuCopyCode}>
                    <ListItemText
                      primaryTypographyProps={{
                        variant: 'h5'
                      }}
                      primary={t(`${item.name}`)}
                    />
                    <ChevronRightTwoToneIcon
                      sx={{
                        color: `${theme.colors.alpha.black[30]}`,
                        opacity: 0.8
                      }}
                    />
                  </MenuItem> */}
                  {/* <ChevronRightTwoToneIcon
                    sx={{
                      color: `${theme.colors.alpha.black[30]}`,
                      opacity: 0.8
                    }}
                  /> */}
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

export default HeaderMenu;
