import { useCallback } from 'react';

// Hooks //
import { useApi } from '@/hooks/useApi';

/* Services */
import { APIService } from 'src/services/api';

export const useLatestTransactions = () => {
  const { data, setData, loading, setLoading, error, setError } = useApi();

  const jwtToken = localStorage.getItem('accessToken');

  const getLatestContributions = useCallback(async () => {
    setLoading(true);

    const data = {
      skip: 0,
      take: 0
    };

    try {
      const result = await APIService.getUserTransactions(jwtToken, data);

      if (result) {
        setData(result.data);
      } else {
        setData(undefined);
      }
    } catch (e: any) {
      setError(e.message);
      setLoading(false);
    }
  }, [setError, setLoading, setData]);

  return [getLatestContributions, { data, loading, error }] as const;
};
