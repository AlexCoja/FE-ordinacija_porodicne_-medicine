import { useCallback } from 'react';

// Hooks //
import { useApi } from '@/hooks/useApi';

/* Services */
import { APIService } from 'src/services/api';

// Types //
import { ChangePasswordResponse } from '@/services/api/api.types';

export const useChnagePassword = () => {
  const { data, setData, loading, setLoading, error, setError } =
    useApi<ChangePasswordResponse>();

  const jwtToken = localStorage.getItem('accessToken');

  const changeOldPassword = useCallback(
    async (
      oldPassword: string,
      newPassword: string,
      confirmedPassword: string
    ) => {
      setLoading(true);

      try {
        const result = await APIService.changeOldPassword(
          oldPassword,
          newPassword,
          confirmedPassword,
          jwtToken
        );
        if (result) {
          setData(result);
        } else {
          setData(undefined);
        }

        setLoading(false);
      } catch (e: any) {
        setError(e.message);
        setLoading(false);
      }
    },
    [setError, setLoading, setData]
  );

  return [changeOldPassword, { data, loading, error }] as const;
};
