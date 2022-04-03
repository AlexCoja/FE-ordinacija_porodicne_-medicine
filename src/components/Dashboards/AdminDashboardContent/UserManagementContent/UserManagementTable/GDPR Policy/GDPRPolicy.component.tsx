import { forwardRef, ReactElement, Ref, useEffect, useState } from 'react';
import router from 'next/router';

/*  Hooks  */
import { useSnackbar } from 'notistack';
import { useGDPR } from '../hooks';

/* Types */
import { GDPRPolicyTypes } from './GDPRPolicy.types';

/* Constants */
import {
  BANNER_SUCCESS_MESSAGE,
  GDPR_USER_CANCEL_BUTTON,
  GDPR_USER_DELETE_BUTTON,
  GDPR_USER_TTILE
} from './GDPRPolicy.constants';
import { AdminUserManagementRoute } from '@/common/routes';

/* Styles  */
import GDPRPolicyStyles from './GDPRPolicy.styles';
import WarningIcon from '@mui/icons-material/WarningAmberTwoTone';
import { Box, Button, Slide, Typography } from '@mui/material';
import { TransitionProps } from '@mui/material/transitions';

export const GDPRPolicy = ({
  isOpen,
  userId,
  setGDPRData
}: GDPRPolicyTypes) => {
  const [anonymiseUser, { data: anonymiseUserData }] = useGDPR();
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
    setGDPRData('');
  };

  const handleAnonymiseUser = () => {
    anonymiseUser(userId);
  };

  useEffect(() => {
    setOpen(isOpen);
  }, [isOpen]);

  useEffect(() => {
    if (anonymiseUserData) {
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
      setGDPRData('');
      router.push(AdminUserManagementRoute);
    }
  }, [anonymiseUserData]);

  return (
    <GDPRPolicyStyles.DialogWrapper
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
        <GDPRPolicyStyles.AvatarError>
          <WarningIcon />
        </GDPRPolicyStyles.AvatarError>

        <Typography
          align="center"
          sx={{
            py: 4,
            px: 6
          }}
          variant="h3"
        >
          {GDPR_USER_TTILE}
        </Typography>

        <Box>
          <Button
            variant="outlined"
            color="warning"
            size="large"
            sx={{
              mx: 1
            }}
            onClick={handleOnClose}
          >
            {GDPR_USER_CANCEL_BUTTON}
          </Button>
          <GDPRPolicyStyles.ButtonError
            onClick={handleAnonymiseUser}
            size="large"
            sx={{
              mx: 1,
              px: 3
            }}
            variant="contained"
          >
            {GDPR_USER_DELETE_BUTTON}
          </GDPRPolicyStyles.ButtonError>
        </Box>
      </Box>
    </GDPRPolicyStyles.DialogWrapper>
  );
};
