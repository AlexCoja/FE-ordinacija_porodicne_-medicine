import { useCallback } from 'react';

// Hooks //
import { useApi } from '@/hooks/useApi';

/* Services */
import { APIService } from 'src/services/api';

export const useDohvatiListuDoktoraHook = () => {
  const { data, setData, loading, setLoading, error, setError } = useApi();

  const dohvatiListuDoktora = useCallback(async () => {
    setLoading(true);

    try {
      const result = await APIService.dohvatiSveDoktore();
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

  return [dohvatiListuDoktora, { data, loading, error }] as const;
};
