import { useCallback } from 'react';
import jwtDecode from 'jwt-decode';

// Hooks //
import { useApi } from '@/hooks/useApi';
import { useAuth } from '@/hooks/useAuth';

/* Services */
import { APIService } from 'src/services/api';

// Types //
import { CurrentUser, VerifyQRCodeResponse } from '@/services/api/api.types';

export const useVerifyQRCode = () => {
  const { login } = useAuth() as any;

  const { data, setData, loading, setLoading, error, setError } =
    useApi<VerifyQRCodeResponse>();

  const jwtToken = sessionStorage.getItem('accessToken');

  const verifyQRcode = useCallback(
    async (code: string) => {
      setLoading(true);

      try {
        const result: boolean = await APIService.verifyQRCode(jwtToken, code);

        if (result) {
          const userInfo: CurrentUser = jwtDecode(jwtToken);

          // Authorize user in system //
          localStorage.setItem('accessToken', jwtToken);
          login();

          // Remove from session storage unnecessary token
          sessionStorage.removeItem('accessToken');

          // return data object as state for usage in parent component
          const formattedData = {
            currentUser: userInfo,
            isValid: result
          };
          setData(formattedData);
        } else {
          setError('invalid Token!');
        }

        setLoading(false);
      } catch (e: any) {
        setError(e.message);
        setLoading(false);
      }
    },
    [setError, setLoading, setData]
  );

  return [verifyQRcode, { data, loading, error }] as const;
};
