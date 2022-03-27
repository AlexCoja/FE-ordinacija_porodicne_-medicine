import { useCallback } from 'react';

// Hooks //
import { useApi } from '@/hooks/useApi';

/* Services */
import { APIService } from 'src/services/api';

export const useUserTransactions = () => {
  const { data, setData, loading, setLoading, error, setError } = useApi();

  const getUserTransactions = useCallback(async () => {
    const jwtToken = localStorage.getItem('accessToken');

    setLoading(true);

    try {
      const result = await APIService.getUserTransactions(jwtToken);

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
  }, [setError, setLoading, setData]);

  return [getUserTransactions, { data, loading, error }] as const;
};
