import { useCallback } from 'react';

// Hooks //
import { useApi } from '@/hooks/useApi';

/* Services */
import { APIService } from 'src/services/api';

export const useListaDijagnozaHook = () => {
  const { data, setData, loading, setLoading, error, setError } = useApi();

  const dohvatiSveDijagnoze = useCallback(async () => {
    setLoading(true);
    try {
      const result = await APIService.dohvatiSveDijagnoze();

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

  return [dohvatiSveDijagnoze, { data, loading, error }] as const;
};
