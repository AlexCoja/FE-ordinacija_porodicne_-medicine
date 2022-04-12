import { useCallback } from 'react';

// Hooks //
import { useApi } from '@/hooks/useApi';

/* Services */
import { APIService } from 'src/services/api';

export const useUser = () => {
  const { data, setData, loading, setLoading, error, setError } = useApi();

  const jwtToken = localStorage.getItem('accessToken');

  const getKYConfirmedUsers = useCallback(async () => {
    setLoading(true);

    try {
      const result = await APIService.getKYConfirmedUsers(jwtToken);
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

  return [getKYConfirmedUsers, { data, loading, error }] as const;
};
