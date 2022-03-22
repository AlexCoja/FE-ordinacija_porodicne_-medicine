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


  const changePassword = useCallback(
    async (
      newPassword: string,
      confirmedPassword: string,
      userID: string | string[]
    ) => {
      setLoading(true);

      try {
        const result = await APIService.changePassword(
          newPassword,
          confirmedPassword,
          userID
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

  return [changePassword, { data, loading, error }] as const;
};
