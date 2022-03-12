// Types //
import { LoginDataParams } from './api.types';

// Consatns //
import { API_URL, BASE_URL } from './api.constants';

export class APIService {
  public static getLoginData = async (LoginData: LoginDataParams) => {
    const requestOptions = {
      method: 'GET',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(LoginData)
    };

    const response = await fetch(BASE_URL + API_URL.login, requestOptions);

    return await response.json();
  };
}
