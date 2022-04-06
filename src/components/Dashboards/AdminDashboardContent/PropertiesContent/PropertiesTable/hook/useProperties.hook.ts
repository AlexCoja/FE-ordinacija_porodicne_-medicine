import { useCallback } from 'react';

// Hooks //
import { useApi } from '@/hooks/useApi';

/* Services */
import { APIService } from 'src/services/api';

export const useProperties = () => {
  const { data, setData, loading, setLoading, error, setError } = useApi();

  const getAllProperties = useCallback(async () => {
    const jwtToken = localStorage.getItem('accessToken');

    setLoading(true);
    const data = {
      skip: 0,
      take: 0
    };

    try {
      const result = await APIService.getAllProperties(jwtToken, data);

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

  return [getAllProperties, { data, loading, error }] as const;
};
