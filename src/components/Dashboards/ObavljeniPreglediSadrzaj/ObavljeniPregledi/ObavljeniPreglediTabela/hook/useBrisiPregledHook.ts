import { useCallback } from 'react';

/* Hooks */
import { useApi } from '@/hooks/useApi';

/* Services */
import { APIService } from 'src/services/api';

/* Types */
import { BrisiPregledTip } from '../BrisiPregled/types';

export const useBrisiPregledHook = () => {
  const { data, setData, loading, setLoading, error, setError } = useApi();

  const brisiPregled = useCallback(
    async (id: string) => {
      setLoading(true);

      const data: BrisiPregledTip = {
        id: id
      };

      try {
        const result = await APIService.brisiPregled(data);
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

  return [brisiPregled, { data, loading, error }] as const;
};
