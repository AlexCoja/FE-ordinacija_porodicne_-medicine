import { useCallback } from 'react';

// Hooks //
import { useApi } from '@/hooks/useApi';

/* Services */
import { APIService } from 'src/services/api';
import { TipoviZaPodatke } from './zakazivaniTermin.types';

export const useZakazaniTerminiHook = () => {
  const { data, setData, loading, setLoading, error, setError } = useApi();
  const podaci: TipoviZaPodatke[] = [];

  const dohvatiSveZakazaneTermine = useCallback(async () => {
    setLoading(true);
    try {
      const zakzaniTermini = await APIService.dohvatiSveZakazaneTermine();
      const listaPacijenata = await APIService.dohvatiSvePacijente();
      const listaSestara = await APIService.dohvatiSveSestre();

      if (zakzaniTermini && listaPacijenata && listaSestara) {
        await zakzaniTermini.data.map((termin: any) => {
          const pacijent = listaPacijenata.data.find(
            (pacijent: any) => pacijent.id === termin.PacijentId
          );

          const sestra = listaSestara.data.find(
            (sestra: any) => sestra.id === termin.SestraId
          );

          if (pacijent && sestra) {
            podaci.push({
              id: termin.id,
              nazivPacijenta: `${pacijent.ime} ${pacijent.prezime}`,
              nazivSestre: `${sestra.ime} ${sestra.prezime}`,
              zakazaniDatum: termin.datum_zakazivanja
            });
          }
        });
      }

      if (podaci.length) {
        setData(podaci);
      } else {
        setData(undefined);
      }

      setLoading(false);
    } catch (e: any) {
      setError(e.message);
      setLoading(false);
    }
  }, [setError, setLoading, setData]);

  return [dohvatiSveZakazaneTermine, { data, loading, error }] as const;
};
