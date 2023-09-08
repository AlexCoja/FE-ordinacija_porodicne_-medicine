import { useCallback } from 'react';

/* Hooks */
import { useApi } from '@/hooks/useApi';

/* Services */
import { APIService } from 'src/services/api';

/* Types */
import { SestreTipovi } from '../types';

export const useDodajNovuSestruHook = () => {
  const { data, setData, loading, setLoading, error, setError } = useApi();

  const dodajNovuSestru = useCallback(
    async (
      ime: string,
      prezime: string,
      jmbg: string,
      datum_rodjenja: string,
      broj_telefona: string
    ) => {
      setLoading(true);

      const data: SestreTipovi = {
        ime: ime,
        prezime: prezime,
        jmbg: jmbg,
        datum_rodjenja: datum_rodjenja,
        broj_telefona: broj_telefona
      };

      try {
        const result = await APIService.dodajNovuSestru(data);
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

  return [dodajNovuSestru, { data, loading, error }] as const;
};
