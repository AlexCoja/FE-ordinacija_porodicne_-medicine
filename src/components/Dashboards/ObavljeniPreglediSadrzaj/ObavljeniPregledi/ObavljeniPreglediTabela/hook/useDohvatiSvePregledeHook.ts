import { useCallback } from 'react';

// Hooks //
import { useApi } from '@/hooks/useApi';

/* Services */
import { APIService } from 'src/services/api';
import { PreglediTypes } from './types';

export const useDohvatiSvePregledeHook = () => {
  const { data, setData, loading, setLoading, error, setError } = useApi();
  const podaci: PreglediTypes[] = [];

  const dohvatiSvePreglede = useCallback(async () => {
    setLoading(true);
    try {
      const listaDoktora = await APIService.dohvatiSveDoktore();
      const listaPacijenata = await APIService.dohvatiSvePacijente();
      const listaDijagnoza = await APIService.dohvatiSveDijagnoze();
      const listaPregleda = await APIService.dohvatiSvePreglede();

      if (listaDijagnoza && listaPacijenata && listaDoktora) {
        await listaPregleda.data.map((pregled: any) => {
          const pacijent = listaPacijenata.data.find(
            (pacijent: any) => pacijent.id === pregled.PacijentId
          );

          const doktor = listaDoktora.data.find(
            (doktor: any) => doktor.id === pregled.DoktorId
          );

          const dijagnoza = listaDijagnoza.data.find(
            (dijagnoza: any) => dijagnoza.id === pregled.DijagnozaId
          );

          if (pacijent && doktor && dijagnoza) {
            podaci.push({
              id: pregled.id,
              nazivPacijenta: `${pacijent.ime} ${pacijent.prezime}`,
              nazivDoktora: `${doktor.ime} ${doktor.prezime}`,
              nazivDijagnoze: dijagnoza.naziv_dijagnoze,
              createdAt: pregled.createdAt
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

  return [dohvatiSvePreglede, { data, loading, error }] as const;
};
