import { forwardRef, ReactElement, Ref, useEffect, useState } from 'react';
import router from 'next/router';

/*  Hooks  */
import { useBanUser } from '../hooks';
import { useSnackbar } from 'notistack';

/* Types */
import { BanUserTypes } from './BanUser.types';

/* Constants */
import {
  BANNER_SUCCESS_MESSAGE,
  BAN_USER_CANCEL_BUTTON,
  BAN_USER_DELETE_BUTTON,
  BAN_USER_TTILE,
  BAN_USER_TTILE1
} from './BanUser.constants';
import { AdminUserManagementRoute } from '@/common/routes';
import { BAN_USER_DATA_EMPTY_STATE } from '../UserManagementTable.constants';

/* Styles  */
import BanUserStyles from './BanUser.styles';
import CloseIcon from '@mui/icons-material/Close';
import { Box, Button, Slide, Typography } from '@mui/material';
import { TransitionProps } from '@mui/material/transitions';

export const BanUser = ({
  isOpen,
  userId,
  userEmail,
  setBanUserData
}: BanUserTypes) => {
  const [banUser, { data: banUserData }] = useBanUser();
  const { enqueueSnackbar } = useSnackbar();
  const [open, setOpen] = useState(false);

  const Transition = forwardRef(function Transition(
    props: TransitionProps & { children: ReactElement<any, any> },
    ref: Ref<unknown>
  ) {
    return <Slide direction="down" ref={ref} {...props} />;
  });

  const handleOnClose = () => {
    setOpen(false);
    setBanUserData(BAN_USER_DATA_EMPTY_STATE);
  };

  const handleUserBanned = () => {
    banUser(userId);
  };

  useEffect(() => {
    setOpen(isOpen);
  }, [isOpen]);

  useEffect(() => {
    if (banUserData) {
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
      setBanUserData(BAN_USER_DATA_EMPTY_STATE);
      router.push(AdminUserManagementRoute);
    }
  }, [banUserData]);

  return (
    <BanUserStyles.DialogWrapper
      open={open}
      maxWidth="sm"
      fullWidth
      TransitionComponent={Transition}
      keepMounted
    >
      <Box
        display="flex"
        alignItems="center"
        justifyContent="center"
        flexDirection="column"
        p={5}
      >
        <BanUserStyles.AvatarError>
          <CloseIcon />
        </BanUserStyles.AvatarError>

        <Typography
          align="center"
          sx={{
            py: 4,
            px: 6
          }}
          variant="h3"
        >
          {BAN_USER_TTILE + userEmail + BAN_USER_TTILE1}
        </Typography>

        <Box>
          <Button
            variant="outlined"
            color="error"
            size="large"
            sx={{
              mx: 1
            }}
            onClick={handleOnClose}
          >
            {BAN_USER_CANCEL_BUTTON}
          </Button>
          <BanUserStyles.ButtonError
            onClick={handleUserBanned}
            size="large"
            sx={{
              mx: 1,
              px: 3
            }}
            variant="contained"
          >
            {BAN_USER_DELETE_BUTTON}
          </BanUserStyles.ButtonError>
        </Box>
      </Box>
    </BanUserStyles.DialogWrapper>
  );
};
