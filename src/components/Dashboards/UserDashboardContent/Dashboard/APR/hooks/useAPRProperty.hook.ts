import { useCallback } from 'react';

// Hooks //
import { useApi } from '@/hooks/useApi';

/* Services */
import { APIService } from 'src/services/api';

export const useAPRProperty = () => {
  const { data, setData, loading, setLoading, error, setError } = useApi();

  const jwtToken = localStorage.getItem('accessToken');

  const getPropertyAPR = useCallback(async () => {
    setLoading(true);
    const propertyKey = 'APR';

    try {
      const result = await APIService.getPropertiesDescription(
        jwtToken,
        propertyKey
      );

      if (result) {
        setData(result.value);
      } else {
        setData(undefined);
      }
    } catch (e: any) {
      setError(e.message);
      setLoading(false);
    }
  }, [setError, setLoading, setData]);

  return [getPropertyAPR, { data, loading, error }] as const;
};
