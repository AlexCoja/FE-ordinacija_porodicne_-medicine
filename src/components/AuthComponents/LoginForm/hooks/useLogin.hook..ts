import { useCallback } from 'react';
import jwt_decode from 'jwt-decode';

// Hooks //
import { useApi } from '@/hooks/useApi';
import { useAuth } from '@/hooks/useAuth';

/* Services */
import { APIService } from 'src/services/api';

// Types //
import { LoginResponseData, LoginDataParams } from '@/services/api/api.types';

export const useLogin = () => {
  const { login } = useAuth() as any;

  const { data, setData, loading, setLoading, error, setError } =
    useApi<LoginResponseData>();

  const userLogin = useCallback(
    async (LoginData: LoginDataParams) => {
      setLoading(true);

      try {
        const result = await APIService.login(LoginData);
        if (result.accessToken) {
          const userInfo: LoginResponseData = jwt_decode(result.accessToken);

          //TODO: Error handling. When BE returns error just write to user message that sign in atempt is invalid.

          // if (
          //   !loginResponseData ||
          //   loginResponseData.password !== LoginData.password //&& !loginResponseData.isVerified
          // ) {
          //   //TODO: Add isVerified to avoid enterence before confrming registration
          //   setError(
          //     new Error('Email and password combination does not match')
          //   );
          //   return;
          // }

          // Authorize user in system
          // if (userInfo.state !== 'Created') {
          if (userInfo.twoFactorAuth === 'False') {
            //TODO: Revert to be equal to false
            // store JWT in LocalStorage
            localStorage.setItem('accessToken', result.accessToken);
            await login();
          } else {
            sessionStorage.setItem('accessToken', result.accessToken);
          }
          // }

          // return data object as state for usage in parent component
          setData(userInfo);
        } else {
          setData(undefined);
        }

        setLoading(false);
      } catch (e: any) {
        if (e.message !== 'Login process failed') {
          setError(e);
          setLoading(false);
        }
      }
    },
    [setError, setLoading, setData]
  );

  return [userLogin, { data, loading, error }] as const;
};
