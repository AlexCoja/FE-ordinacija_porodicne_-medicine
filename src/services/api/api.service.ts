// Types //
import { DodajTerminTipovi } from '@/components/Dashboards/ZakazaniTerminiSadrzaj/ZakazaniTermini/ZakazaniTerminiTabela/DodajNoviTermin/types';

// Consatns //
import { API_URL, BASE_URL } from './api.constants';
import { IzbrisanTerminTipovi } from '@/components/Dashboards/ZakazaniTerminiSadrzaj/ZakazaniTermini/ZakazaniTerminiTabela/IzbrisiTermin/types';
import { DodajNovuDijagnozuTip } from '@/components/Dashboards/ObaviPregledSadrzaj/ObaviPregled/ObaviPregledTabela/DodajNovuDijagnozu/types';
import {
  DoktorTipovi,
  PregledTipovi
} from '@/components/Dashboards/ObaviPregledSadrzaj/ObaviPregled/ObaviPregledTabela/KreirajPregled/types';
import { BrisiDijagnozuTip } from '@/components/Dashboards/ObaviPregledSadrzaj/ObaviPregled/ObaviPregledTabela/BrisiDijagnozu/types';
import { BrisiPregledTip } from '@/components/Dashboards/ObavljeniPreglediSadrzaj/ObavljeniPregledi/ObavljeniPreglediTabela/BrisiPregled/types';
import { DoktoriTipovi } from '@/components/Dashboards/DoktoriSadrzaj/Doktori/DoktoriTabela/DodajNovogDoktora/types';
import { PacijentiTipovi } from '@/components/Dashboards/PacijentiSadrzaj/Pacijenti/PacijentiTabela/DodajNovogPacijenta/types';
import { SestreTipovi } from '@/components/Dashboards/SestreSadrzaj/Sestre/SestreTabela/DodajNovuSestru/types';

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

  public static dohvatiSveDoktore = async () => {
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
      BASE_URL + API_URL.dohvatiSveDoktore,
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

  public static dodajNoviPregled = async (noviPregled: PregledTipovi) => {
    const requestOptions = {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
        Accept: '*/*',
        'Accept-Encoding': 'gzip, deflate, br'
      },
      body: JSON.stringify(noviPregled)
    };

    const response = await fetch(
      BASE_URL + API_URL.dodajNoviPregled,
      requestOptions
    );

    return await response.json();
  };

  public static brisiDijagnozu = async (dijganoza: BrisiDijagnozuTip) => {
    const requestOptions = {
      method: 'DELETE',
      headers: {
        'Content-Type': 'application/json',
        Accept: '*/*',
        'Accept-Encoding': 'gzip, deflate, br'
      }
    };

    const response = await fetch(
      `${BASE_URL + API_URL.brisiDijagnozu}/${dijganoza.id}`,
      requestOptions
    );

    return await response.json();
  };

  public static dohvatiSvePreglede = async () => {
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
      BASE_URL + API_URL.dohvatiSvePreglede,
      requestOptions
    );
    return await response.json();
  };

  public static brisiPregled = async (pregled: BrisiPregledTip) => {
    const requestOptions = {
      method: 'DELETE',
      headers: {
        'Content-Type': 'application/json',
        Accept: '*/*',
        'Accept-Encoding': 'gzip, deflate, br'
      }
    };

    const response = await fetch(
      `${BASE_URL + API_URL.brisiPregled}/${pregled.id}`,
      requestOptions
    );

    return await response.json();
  };

  public static brisiDoktora = async (id: string) => {
    const requestOptions = {
      method: 'DELETE',
      headers: {
        'Content-Type': 'application/json',
        Accept: '*/*',
        'Accept-Encoding': 'gzip, deflate, br'
      }
    };

    const response = await fetch(
      `${BASE_URL + API_URL.brisiDoktora}/${id}`,
      requestOptions
    );

    return await response.json();
  };

  public static dodajNovogDoktora = async (doktor: DoktoriTipovi) => {
    const requestOptions = {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
        Accept: '*/*',
        'Accept-Encoding': 'gzip, deflate, br'
      },
      body: JSON.stringify(doktor)
    };

    const response = await fetch(
      BASE_URL + API_URL.dodajNovogDoktora,
      requestOptions
    );

    return await response.json();
  };

  public static dodajNovogPacijenta = async (pacijent: PacijentiTipovi) => {
    const requestOptions = {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
        Accept: '*/*',
        'Accept-Encoding': 'gzip, deflate, br'
      },
      body: JSON.stringify(pacijent)
    };

    const response = await fetch(
      BASE_URL + API_URL.dodajNovogPacijenta,
      requestOptions
    );

    return await response.json();
  };

  public static brisiPacijenta = async (id: string) => {
    const requestOptions = {
      method: 'DELETE',
      headers: {
        'Content-Type': 'application/json',
        Accept: '*/*',
        'Accept-Encoding': 'gzip, deflate, br'
      }
    };

    const response = await fetch(
      `${BASE_URL + API_URL.brisiPacijenta}/${id}`,
      requestOptions
    );

    return await response.json();
  };

  public static dodajNovuSestru = async (sestra: SestreTipovi) => {
    const requestOptions = {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
        Accept: '*/*',
        'Accept-Encoding': 'gzip, deflate, br'
      },
      body: JSON.stringify(sestra)
    };

    const response = await fetch(
      BASE_URL + API_URL.dodajNovuSestru,
      requestOptions
    );

    return await response.json();
  };

  public static brisiSestru = async (id: string) => {
    const requestOptions = {
      method: 'DELETE',
      headers: {
        'Content-Type': 'application/json',
        Accept: '*/*',
        'Accept-Encoding': 'gzip, deflate, br'
      }
    };

    const response = await fetch(
      `${BASE_URL + API_URL.brisiSestru}/${id}`,
      requestOptions
    );

    return await response.json();
  };
}
