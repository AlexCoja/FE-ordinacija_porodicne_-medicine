import { useCallback } from 'react';

// Hooks //
import { useApi } from '@/hooks/useApi';

/* Services */
import { APIService } from 'src/services/api';

export const usePropertiesDescription = () => {
  const { data, setData, loading, setLoading, error, setError } = useApi();

  const jwtToken = localStorage.getItem('accessToken');

  const getPropertiesDescription = useCallback(async () => {
    setLoading(true);
    const propertyKey = 'Dashboard Text';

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

  return [getPropertiesDescription, { data, loading, error }] as const;
};
