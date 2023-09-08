import { useCallback } from 'react';

/* Hooks */
import { useApi } from '@/hooks/useApi';

/* Services */
import { APIService } from 'src/services/api';

/* Types */
import { BrisiDijagnozuTip } from '../BrisiDijagnozu/types';

export const useBrisiDijagnozuHook = () => {
  const { data, setData, loading, setLoading, error, setError } = useApi();

  const brisiDijagnozu = useCallback(
    async (id: string) => {
      setLoading(true);

      const data: BrisiDijagnozuTip = {
        id: id
      };

      try {
        const result = await APIService.brisiDijagnozu(data);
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

  return [brisiDijagnozu, { data, loading, error }] as const;
};
