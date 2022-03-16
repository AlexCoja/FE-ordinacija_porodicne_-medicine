// Types //
import { LoginDataParams, RegisterDataParams } from './api.types';

// Consatns //
import { API_URL, BASE_URL } from './api.constants';

export class APIService {
  public static login = async (LoginData: LoginDataParams) => {
    const requestOptions = {
      method: 'POST',
      headers: { Accept: '*/*', 'Content-Type': 'application/json' },
      body: JSON.stringify(LoginData)
    };

    const response = await fetch(BASE_URL + API_URL.login, requestOptions);

    return await response.json();
  };

  public static registration = async (RegisterData: RegisterDataParams) => {
    console.log(
      '🚀 ~ file: api.service.ts ~ line 21 ~ APIService ~ registration= ~ RegisterData',
      RegisterData
    );

    const requestOptions = {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
        'Access-Control-Allow-Origin': '*'
      },
      body: JSON.stringify(RegisterData)
    };

    const response = await fetch(BASE_URL + API_URL.register, requestOptions);

    return await response.json();
  };

  public static recoverPassword = async (email: string) => {
    const requestOptions = {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(email)
    };

    const response = await fetch(
      BASE_URL + API_URL.recoverPassword,
      requestOptions
    );

    return await response.json();
  };

  public static changePassword = async (email: string) => {
    const requestOptions = {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(email)
    };

    const response = await fetch(
      BASE_URL + API_URL.changePassword,
      requestOptions
    );

    return await response.json();
  };
}
