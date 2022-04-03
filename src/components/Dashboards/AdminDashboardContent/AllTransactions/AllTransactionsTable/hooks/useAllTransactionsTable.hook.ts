import { useCallback } from 'react';

// Hooks //
import { useApi } from '@/hooks/useApi';

/* Services */
import { APIService } from 'src/services/api';

export const useAllTransactions = () => {
  const { data, setData, loading, setLoading, error, setError } = useApi();

  const getAllTransactions = useCallback(async () => {
    const jwtToken = localStorage.getItem('accessToken');

    setLoading(true);
    const data = {
      skip: 0,
      take: 0
    };

    try {
      const result = await APIService.getAllTransactions(jwtToken, data);

      if (result) {
        setData(result.data);
      } else {
        setData(undefined);
      }

      setLoading(false);
    } catch (e: any) {
      setError(e.message);
      setLoading(false);
    }
  }, [setError, setLoading, setData]);

  return [getAllTransactions, { data, loading, error }] as const;
};
