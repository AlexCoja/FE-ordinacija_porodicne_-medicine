import { useCallback } from 'react';

/* Hooks */
import { useApi } from '@/hooks/useApi';

/* Services */
import { APIService } from 'src/services/api';

/* Types */
import { DodajTerminTipovi } from '../types';

export const useDodajNoviTerminHook = () => {
  const { data, setData, loading, setLoading, error, setError } = useApi();

  const dodajNoviTermin = useCallback(
    async (PacijentId: string, SestraId: string, datum_zakazivanja: string) => {
      setLoading(true);

      const data: DodajTerminTipovi = {
        PacijentId: PacijentId,
        SestraId: SestraId,
        datum_zakazivanja: datum_zakazivanja
      };

      try {
        const result = await APIService.dodajNoviTermin(data);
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

  return [dodajNoviTermin, { data, loading, error }] as const;
};
