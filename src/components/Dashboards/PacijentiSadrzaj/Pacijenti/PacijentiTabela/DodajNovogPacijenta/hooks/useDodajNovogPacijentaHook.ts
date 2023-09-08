import { useCallback } from 'react';

/* Hooks */
import { useApi } from '@/hooks/useApi';

/* Services */
import { APIService } from 'src/services/api';

/* Types */
import { PacijentiTipovi } from '../types';

export const useDodajNovogPacijentaHook = () => {
  const { data, setData, loading, setLoading, error, setError } = useApi();

  const dodajNovogPacijenta = useCallback(
    async (
      ime: string,
      prezime: string,
      jmbg: string,
      datum_rodjenja: string,
      broj_telefona: string
    ) => {
      setLoading(true);

      const data: PacijentiTipovi = {
        ime: ime,
        prezime: prezime,
        jmbg: jmbg,
        datum_rodjenja: datum_rodjenja,
        broj_telefona: broj_telefona
      };

      try {
        const result = await APIService.dodajNovogPacijenta(data);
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

  return [dodajNovogPacijenta, { data, loading, error }] as const;
};
