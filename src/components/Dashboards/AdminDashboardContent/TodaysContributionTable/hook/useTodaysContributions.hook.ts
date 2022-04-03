import { useCallback } from 'react';

// Hooks //
import { useApi } from '@/hooks/useApi';

/* Services */
import { APIService } from 'src/services/api';

export const useTodaysContributions = () => {
  const { data, setData, loading, setLoading, error, setError } = useApi();

  const getTodaysContributions = useCallback(async () => {
    const jwtToken = localStorage.getItem('accessToken');

    setLoading(true);
    const data = {
      skip: 0,
      take: 0
    };

    try {
      const result = await APIService.getTodaysContributions(jwtToken, data);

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

  return [getTodaysContributions, { data, loading, error }] as const;
};
