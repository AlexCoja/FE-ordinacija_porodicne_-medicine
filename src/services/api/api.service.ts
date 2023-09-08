// Types //
import { DodajTerminTipovi } from '@/components/Dashboards/ZakazaniTerminiSadrzaj/ZakazaniTermini/ZakazaniTerminiTabela/DodajNoviTermin/types';

// Consatns //
import { API_URL, BASE_URL } from './api.constants';
import { IzbrisanTerminTipovi } from '@/components/Dashboards/ZakazaniTerminiSadrzaj/ZakazaniTermini/ZakazaniTerminiTabela/IzbrisiTermin/types';
import { DodajNovuDijagnozuTip } from '@/components/Dashboards/ObaviPregledSadrzaj/ObaviPregled/ObaviPregledTabela/DodajNovuDijagnozu/types';

export class APIService {
  public static izbrisiTermin = async (termin: IzbrisanTerminTipovi) => {
    const requestOptions = {
      method: 'DELETE',
      headers: {
        'Content-Type': 'application/json',
        Accept: '*/*',
        'Accept-Encoding': 'gzip, deflate, br'
      }
    };

    const response = await fetch(
      `${BASE_URL + API_URL.izbrisiTermin}/${termin.id}`,
      requestOptions
    );

    return await response.json();
  };

  public static dodajNoviTermin = async (
    NoviTerminPodaci: DodajTerminTipovi
  ) => {
    const requestOptions = {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
        Accept: '*/*',
        'Accept-Encoding': 'gzip, deflate, br'
      },
      body: JSON.stringify(NoviTerminPodaci)
    };

    const response = await fetch(
      BASE_URL + API_URL.dodajNoviTermin,
      requestOptions
    );

    return await response.json();
  };

  public static dohvatiSveZakazaneTermine = async () => {
    const requestOptions = {
      method: 'GET',
      headers: {
        Accept: '*/*',
        'Accept-Encoding': 'gzip, deflate, br',
        'Content-Type': 'application/json',
        'Access-Control-Allow-Origin': '*'
      }
    };

    const response = await fetch(
      BASE_URL + API_URL.dohvatiSveZakazaneTermine,
      requestOptions
    );
    return await response.json();
  };

  public static dohvatiSvePacijente = async () => {
    const requestOptions = {
      method: 'GET',
      headers: {
        Accept: '*/*',
        'Accept-Encoding': 'gzip, deflate, br',
        'Content-Type': 'application/json',
        'Access-Control-Allow-Origin': '*'
      }
    };

    const response = await fetch(
      BASE_URL + API_URL.dohvatiSvePacijente,
      requestOptions
    );
    return await response.json();
  };

  public static dohvatiSveSestre = async () => {
    const requestOptions = {
      method: 'GET',
      headers: {
        Accept: '*/*',
        'Accept-Encoding': 'gzip, deflate, br',
        'Content-Type': 'application/json',
        'Access-Control-Allow-Origin': '*'
      }
    };

    const response = await fetch(
      BASE_URL + API_URL.dohvatiSveSestre,
      requestOptions
    );
    return await response.json();
  };

  public static dohvatiSveDijagnoze = async () => {
    const requestOptions = {
      method: 'GET',
      headers: {
        Accept: '*/*',
        'Accept-Encoding': 'gzip, deflate, br',
        'Content-Type': 'application/json',
        'Access-Control-Allow-Origin': '*'
      }
    };

    const response = await fetch(
      BASE_URL + API_URL.dohvatiSveDijagnoze,
      requestOptions
    );
    return await response.json();
  };

  public static dodajNovuDijagnozu = async (
    novaDijagnoza: DodajNovuDijagnozuTip
  ) => {
    const requestOptions = {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
        Accept: '*/*',
        'Accept-Encoding': 'gzip, deflate, br'
      },
      body: JSON.stringify(novaDijagnoza)
    };

    const response = await fetch(
      BASE_URL + API_URL.dodajNovuDijagnozu,
      requestOptions
    );

    return await response.json();
  };
}
