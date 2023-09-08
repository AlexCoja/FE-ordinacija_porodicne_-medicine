import { useCallback } from 'react';

// Hooks //
import { useApi } from '@/hooks/useApi';

/* Services */
import { APIService } from 'src/services/api';

export const useDohvatiListuPacijenataHook = () => {
  const { data, setData, loading, setLoading, error, setError } = useApi();

  const dohvatiListuPacijenata = useCallback(async () => {
    setLoading(true);

    try {
      const result = await APIService.dohvatiSvePacijente();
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

  return [dohvatiListuPacijenata, { data, loading, error }] as const;
};
