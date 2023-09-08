import { useCallback } from 'react';

/* Hooks */
import { useApi } from '@/hooks/useApi';

/* Services */
import { APIService } from 'src/services/api';

/* Types */
import { PregledTipovi } from '../types';

export const useDodajNoviPregledHook = () => {
  const { data, setData, loading, setLoading, error, setError } = useApi();

  const dodajNoviPregled = useCallback(
    async (PacijentId: string, DoktorId: string, DijagnozaId: string) => {
      setLoading(true);

      const data: PregledTipovi = {
        PacijentId: PacijentId,
        DoktorId: DoktorId,
        DijagnozaId: DijagnozaId
      };

      try {
        const result = await APIService.dodajNoviPregled(data);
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

  return [dodajNoviPregled, { data, loading, error }] as const;
};
