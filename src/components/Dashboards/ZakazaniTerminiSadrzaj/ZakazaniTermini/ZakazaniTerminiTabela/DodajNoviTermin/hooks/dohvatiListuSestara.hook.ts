import { useCallback } from 'react';

// Hooks //
import { useApi } from '@/hooks/useApi';

/* Services */
import { APIService } from 'src/services/api';

export const useDohvatiListuSestaraHook = () => {
  const { data, setData, loading, setLoading, error, setError } = useApi();

  const dohvatiListuSestara = useCallback(async () => {
    setLoading(true);

    try {
      const result = await APIService.dohvatiSveSestre();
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

  return [dohvatiListuSestara, { data, loading, error }] as const;
};
