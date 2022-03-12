import { useCallback } from 'react';

// Hooks //
import { useApi } from '@/hooks/useApi';
import { useAuth } from '@/hooks/useAuth';

/* Services */
import { APIService } from 'src/services/api';

// Types //
import { GetLoginDataResult, LoginDataParams } from '@/services/api/api.types';
import { JWT_EXPIRES_IN, JWT_SECRET, sign } from '@/utils/jwt';

export const useLogin = () => {
  const { login } = useAuth() as any;

  const { data, setData, loading, setLoading, error, setError } =
    useApi<GetLoginDataResult>();

  const getUserLoginData = useCallback(
    async (LoginData: LoginDataParams) => {
      setLoading(true);

      try {
        const result = await APIService.getLoginData(LoginData);
        if (result) {
          if (
            !result ||
            (result.password !== LoginData.password && !result.isVerified)
          ) {
            //TODO: Add isVerified to avoid enterence before confrming registration
            setError(
              new Error('Email and password combination does not match')
            );
            return;
          }

          // create JWT token and store in local storage
          const accessToken = sign(result, JWT_SECRET, {
            expiresIn: JWT_EXPIRES_IN
          });
          localStorage.setItem('accessToken', accessToken);

          
          // store in redux login result object (for deep user role usage)
          login(result);

          // return data object as state for usage in parent component
          setData(result);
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

  return [getUserLoginData, { data, loading, error }] as const;
};
