import { useCallback } from 'react';

/* Hooks */
import { useApi } from '@/hooks/useApi';

/* Services */
import { APIService } from 'src/services/api';

export const useBrisiSestruHook = () => {
  const { data, setData, loading, setLoading, error, setError } = useApi();

  const brisiSestru = useCallback(
    async (id: string) => {
      setLoading(true);

      try {
        const result = await APIService.brisiSestru(id);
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

  return [brisiSestru, { data, loading, error }] as const;
};
