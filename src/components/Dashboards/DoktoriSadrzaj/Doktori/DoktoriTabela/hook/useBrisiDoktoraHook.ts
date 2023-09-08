import { useCallback } from 'react';

/* Hooks */
import { useApi } from '@/hooks/useApi';

/* Services */
import { APIService } from 'src/services/api';

export const useBrisiDoktoraHook = () => {
  const { data, setData, loading, setLoading, error, setError } = useApi();

  const brisiDoktora = useCallback(
    async (id: string) => {
      setLoading(true);

      try {
        const result = await APIService.brisiDoktora(id);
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

  return [brisiDoktora, { data, loading, error }] as const;
};
