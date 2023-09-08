import { useCallback } from 'react';

/* Hooks */
import { useApi } from '@/hooks/useApi';

/* Services */
import { APIService } from 'src/services/api';

export const useBrisiPacijntaHook = () => {
  const { data, setData, loading, setLoading, error, setError } = useApi();

  const brisiPacijenta = useCallback(
    async (id: string) => {
      setLoading(true);

      try {
        const result = await APIService.brisiPacijenta(id);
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
    },
    [setError, setLoading, setData]
  );

  return [brisiPacijenta, { data, loading, error }] as const;
};
