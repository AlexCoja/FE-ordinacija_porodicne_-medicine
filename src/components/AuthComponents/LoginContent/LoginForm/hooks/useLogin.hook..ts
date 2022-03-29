import { useCallback } from 'react';
import { useDispatch } from '@/store';
import jwt_decode from 'jwt-decode';

// Hooks //
import { useApi } from '@/hooks/useApi';
import { useAuth } from '@/hooks/useAuth';
import { updateUserInfo } from '@/slices/userInfo.slice';
import { update2FV } from '@/slices/twoFactorAuth.slice';
import { updateKYCState } from '@/slices/kycVerified.slice';
import { updateQRCodeState } from '@/slices/showQRCode.slice';

/* Services */
import { APIService } from 'src/services/api';

// Types //
import { LoginResponseData, LoginDataParams } from '@/services/api/api.types';

export const useLogin = () => {
  const { login } = useAuth() as any;
  const dispatch = useDispatch();

  const { data, setData, loading, setLoading, error, setError } =
    useApi<LoginResponseData>();

  const userLogin = useCallback(
    async (LoginData: LoginDataParams) => {
      setLoading(true);

      try {
        const result = await APIService.login(LoginData);

        if (result.accessToken) {
          const userInfo: LoginResponseData = jwt_decode(result.accessToken);

          // Update global state for user info //
          dispatch(updateUserInfo(userInfo));
          dispatch(update2FV(userInfo.twoFactorAuth === 'True' ? true : false));
          dispatch(updateKYCState(userInfo.state));
          dispatch(
            updateQRCodeState({
              showQrCode: userInfo.showQrCode === 'True' ? true : false
            })
          );

          // Authorize user in system
          if (userInfo.banned === 'False') {
            if (userInfo.state !== 'Created') {
              if (userInfo.twoFactorAuth === 'False') {
                // store JWT in LocalStorage
                localStorage.setItem('accessToken', result.accessToken);
                await login();
              } else {
                sessionStorage.setItem('accessToken', result.accessToken);
              }
            }
          }

          // return data object as state for usage in parent component
          setData(userInfo);
        } else {
          setError(result.errors);
        }

        setLoading(false);
      } catch (e: any) {
        setError(e);
        setLoading(false);
      }
    },
    [setError, setLoading, setData]
  );

  return [userLogin, { data, loading, error }] as const;
};
