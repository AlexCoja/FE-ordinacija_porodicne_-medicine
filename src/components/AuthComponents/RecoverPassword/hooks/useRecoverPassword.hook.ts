import { useCallback } from 'react';

// Hooks //
import { useApi } from '@/hooks/useApi';

/* Services */
import { APIService } from 'src/services/api';

// Types //
import { RecoverPasswordResponse } from '@/services/api/api.types';

export const useRecoverPassword = () => {
  const { data, setData, loading, setLoading, error, setError } =
    useApi<RecoverPasswordResponse>();

  const recoverPassword = useCallback(
    async (email: string) => {
      setLoading(true);

      try {
        const result = await APIService.recoverPassword(email);
        if (result) {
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

  return [recoverPassword, { data, loading, error }] as const;
};
