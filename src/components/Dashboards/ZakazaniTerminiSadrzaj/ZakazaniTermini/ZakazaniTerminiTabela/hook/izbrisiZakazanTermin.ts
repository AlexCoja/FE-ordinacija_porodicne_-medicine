import { useCallback } from 'react';

/* Hooks */
import { useApi } from '@/hooks/useApi';

/* Services */
import { APIService } from 'src/services/api';

/* Types */
import { IzbrisanTerminTipovi } from '../IzbrisiTermin/types';

export const useIzbrisiTerminHook = () => {
  const { data, setData, loading, setLoading, error, setError } = useApi();

  const izbrisiTermin = useCallback(
    async (id: string) => {
      setLoading(true);

      const data: IzbrisanTerminTipovi = {
        id: id
      };
      console.log('🚀 ~ file: izbrisiZakazanTermin.ts:22 ~ data:', data);

      try {
        const result = await APIService.izbrisiTermin(data);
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

  return [izbrisiTermin, { data, loading, error }] as const;
};
