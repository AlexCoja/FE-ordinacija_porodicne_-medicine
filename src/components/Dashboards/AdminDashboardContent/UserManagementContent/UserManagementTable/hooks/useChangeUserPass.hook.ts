import { useCallback } from 'react';

// Hooks //
import { useApi } from '@/hooks/useApi';

/* Services */
import { APIService } from 'src/services/api';

export const useChangeUserPass = () => {
  const { data, setData, loading, setLoading, error, setError } = useApi();

  const requestChangePass = useCallback(
    async (userEmail: string) => {
      setLoading(true);

      try {
        const result = await APIService.requestChangeUserPassword(userEmail);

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

  return [requestChangePass, { data, loading, error }] as const;
};
