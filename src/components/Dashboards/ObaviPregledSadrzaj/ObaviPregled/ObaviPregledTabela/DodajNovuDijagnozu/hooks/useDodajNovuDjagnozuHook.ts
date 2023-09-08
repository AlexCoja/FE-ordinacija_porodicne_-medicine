import { useCallback } from 'react';

/* Hooks */
import { useApi } from '@/hooks/useApi';

/* Services */
import { APIService } from 'src/services/api';

/* Types */
import { DodajNovuDijagnozuTip } from '../types';

export const useDodajNovuDijagnozuHook = () => {
  const { data, setData, loading, setLoading, error, setError } = useApi();

  const dodajNovuDijagnozu = useCallback(
    async (naziv_dijagnoze: string) => {
      setLoading(true);

      const data: DodajNovuDijagnozuTip = {
        naziv_dijagnoze: naziv_dijagnoze
      };

      try {
        const result = await APIService.dodajNovuDijagnozu(data);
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

  return [dodajNovuDijagnozu, { data, loading, error }] as const;
};
