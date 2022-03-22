import { useCallback } from 'react';

// Hooks //
import { useApi } from '@/hooks/useApi';

/* Services */
import { APIService } from 'src/services/api';

export const useConfirmEmail = () => {
  const { data, setData, loading, setLoading, error, setError } = useApi();

  const activateUser = useCallback(
    async (userId: string | string[]) => {
      setLoading(true);

      try {
        const result = await APIService.activateUser(userId);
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

  return [activateUser, { data, loading, error }] as const;
};
