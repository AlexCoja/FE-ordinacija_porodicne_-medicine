import type { FC, ReactNode } from 'react';
import { useEffect, useState } from 'react';
import { useRouter } from 'next/router';
import PropTypes from 'prop-types';
import { useAuth } from 'src/hooks/useAuth';
import { useSnackbar } from 'notistack';
import { Slide } from '@mui/material';
import jwtDecode from 'jwt-decode';
import { useDispatch } from '@/store';
import { updateUserInfo } from '@/slices/userInfo.slice';
import { update2FV } from '@/slices/twoFactorAuth.slice';
import { CurrentUser } from '@/services/api/api.types';
import {
  updateCryptoAddress,
  updateKYCState
} from '@/slices/kycVerified.slice';

interface AuthenticatedProps {
  children: ReactNode;
}

export const Authenticated: FC<AuthenticatedProps> = (props) => {
  const { children } = props;
  const auth = useAuth();
  const router = useRouter();
  const [verified, setVerified] = useState(false);
  const { enqueueSnackbar } = useSnackbar();
  const dispatch = useDispatch();

  const jwtToken = localStorage.getItem('accessToken');
  const current2FV = sessionStorage.getItem('current2FV');

  useEffect(() => {
    if (!router.isReady) {
      return;
    }

    if (!auth.isAuthenticated) {
      router.push({
        pathname: '/auth/login',
        query: { backTo: router.asPath }
      });
    } else {
      if (jwtToken) {
        const userInfo: CurrentUser = jwtDecode(jwtToken);
        const currentState = localStorage.getItem('currentState');
        const currentAddress = localStorage.getItem('currentAddress');

        dispatch(updateUserInfo(userInfo));
        dispatch(update2FV(current2FV === 'true' ? true : false));
        dispatch(updateKYCState(userInfo.state));

        if (currentState && currentAddress) {
          dispatch(updateKYCState(currentState));
          dispatch(updateCryptoAddress(currentAddress));
        }
      }
      setVerified(true);

      enqueueSnackbar('You are successfully authenticated!', {
        variant: 'success',
        anchorOrigin: {
          vertical: 'bottom',
          horizontal: 'right'
        },
        autoHideDuration: 2000,
        TransitionComponent: Slide
      });
    }
  }, [router.isReady]);

  if (!verified) {
    return null;
  }

  return <>{children}</>;
};

Authenticated.propTypes = {
  children: PropTypes.node
};
