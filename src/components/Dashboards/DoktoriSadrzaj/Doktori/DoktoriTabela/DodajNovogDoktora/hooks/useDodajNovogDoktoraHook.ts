import { useCallback } from 'react';

/* Hooks */
import { useApi } from '@/hooks/useApi';

/* Services */
import { APIService } from 'src/services/api';

/* Types */
import { DoktoriTipovi } from '../types';

export const useDodajNovogDoktoraHook = () => {
  const { data, setData, loading, setLoading, error, setError } = useApi();

  const dodajNovogDoktora = useCallback(
    async (
      ime: string,
      prezime: string,
      jmbg: string,
      datum_rodjenja: string,
      broj_telefona: string
    ) => {
      setLoading(true);

      const data: DoktoriTipovi = {
        ime: ime,
        prezime: prezime,
        jmbg: jmbg,
        datum_rodjenja: datum_rodjenja,
        broj_telefona: broj_telefona
      };

      try {
        const result = await APIService.dodajNovogDoktora(data);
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

  return [dodajNovogDoktora, { data, loading, error }] as const;
};
