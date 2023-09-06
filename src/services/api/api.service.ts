// Types //
import {
  AddNewUserTypes,
  LoginDataParams,
  RegisterDataParams
} from './api.types';

// Consatns //
import { API_URL, BASE_URL } from './api.constants';

export class APIService {
  /*    >>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>> ZAKAZIVANJE PREGLEDA  <<<<<<<<<<<<<<<<<<<<<<<<<<<<<<<<<<<<<<<<<<<<<  */

  public static banUser = async (jwtToken: string, userId: string) => {
    const requestOptions = {
      method: 'PATCH',
      headers: {
        Accept: '*/*',
        Authorization: `Bearer ${jwtToken}`,
        'Accept-Encoding': 'gzip, deflate, br',
        'Content-Type': 'application/json'
      },
      body: JSON.stringify({ userId: userId })
    };

    const response = await fetch(BASE_URL + API_URL.banUser, requestOptions);
    return await response.json();
  };

  public static addNewUser = async (
    jwtToken: string,
    AddNewUserData: AddNewUserTypes
  ) => {
    const requestOptions = {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
        Accept: '*/*',
        Authorization: `Bearer ${jwtToken}`,
        'Accept-Encoding': 'gzip, deflate, br'
      },
      body: JSON.stringify(AddNewUserData)
    };

    const response = await fetch(BASE_URL + API_URL.addNewUser, requestOptions);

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
}
