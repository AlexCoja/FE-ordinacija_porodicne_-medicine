import { useCallback } from 'react';

// Hooks //
import { useApi } from '@/hooks/useApi';
import { useAuth } from '@/hooks/useAuth';

/* Services */
import { APIService } from 'src/services/api';
import { decode } from '@/utils/jwt';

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
        if (result) {
          // create JWT token and store in local storage
          // const accessToken = sign(result, JWT_SECRET, {
          //   expiresIn: JWT_EXPIRES_IN
          // });

          const loginResponseData = decode(result.token) as any;

          if (
            !loginResponseData ||
            loginResponseData.password !== LoginData.password //&& !loginResponseData.isVerified
          ) {
            //TODO: Add isVerified to avoid enterence before confrming registration
            setError(
              new Error('Email and password combination does not match')
            );
            return;
          }

          // store JWT in LocalStorage
          localStorage.setItem('accessToken', result.token);

          // store in redux login result object (for deep user role usage)
          login(loginResponseData); 

          // return data object as state for usage in parent component
          setData(loginResponseData);
        } else {
          setData(undefined);
        }

        setLoading(false);
      } catch (e: any) {
        if (e.message !== 'HTTP_CALL_CANCELED_MESSAGE') {
          setError(e);
          setLoading(false);
        }
      }
    },
    [setError, setLoading, setData]
  );

  return [userLogin, { data, loading, error }] as const;
};
