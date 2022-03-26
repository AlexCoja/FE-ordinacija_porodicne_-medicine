// Types //
import { LoginDataParams, RegisterDataParams } from './api.types';

// Consatns //
import { API_URL, BASE_URL } from './api.constants';

export class APIService {
  // Authorization services //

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
      method: 'GET',
      headers: { 'Content-Type': 'application/json' }
    };

    const response = await fetch(
      BASE_URL + API_URL.recoverPassword + `?email=${email}`,
      requestOptions
    );

    return await response.json();
  };

  public static changePassword = async (
    password: string,
    confirmedPassword: string,
    userID: string | string[]
  ) => {
    const requestOptions = {
      method: 'PATCH',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({
        id: userID,
        newPassword: password,
        newPasswordConfirmed: confirmedPassword
      })
    };

    const response = await fetch(
      BASE_URL + API_URL.changePassword,
      requestOptions
    );

    return await response.json();
  };

  public static getQrCode = async (jwtToken: string) => {
    const requestOptions = {
      method: 'GET',
      headers: {
        Accept: '*/*',
        Authorization: `Bearer ${jwtToken}`,
        'Accept-Encoding': 'gzip, deflate, br'
      }
    };

    const response = await fetch(BASE_URL + API_URL.getQRCode, requestOptions);
    return await response.json();
  };

  public static verifyQRCode = async (jwtToken: string, code: string) => {
    const requestOptions = {
      method: 'GET',
      headers: {
        Accept: '*/*',
        Authorization: `Bearer ${jwtToken}`,
        'Accept-Encoding': 'gzip, deflate, br'
      }
    };

    const response = await fetch(
      BASE_URL + API_URL.verifyQRCode + `?code=${code}`,
      requestOptions
    );
    return await response.json();
  };

  public static activateUser = async (userId: string | string[]) => {
    const requestOptions = {
      method: 'GET',
      headers: {
        Accept: '*/*',
        'Accept-Encoding': 'gzip, deflate, br'
      }
    };

    const response = await fetch(
      BASE_URL + API_URL.confirmEmail + `?user_id=${userId}`,
      requestOptions
    );
    return await response.json();
  };

  // Dashboards section //
  public static enable2FV = async (jwtToken: string) => {
    const requestOptions = {
      method: 'PATCH',
      headers: {
        Accept: '*/*',
        Authorization: `Bearer ${jwtToken}`,
        'Accept-Encoding': 'gzip, deflate, br'
      }
    };

    const response = await fetch(BASE_URL + API_URL.enable2FV, requestOptions);
    return await response.json();
  };

  public static disable2FV = async (jwtToken: string) => {
    const requestOptions = {
      method: 'PATCH',
      headers: {
        Accept: '*/*',
        Authorization: `Bearer ${jwtToken}`,
        'Accept-Encoding': 'gzip, deflate, br'
      }
    };

    const response = await fetch(BASE_URL + API_URL.disable2FV, requestOptions);
    return await response.json();
  };

  public static getSumSubAccessToken = async (jwtToken: string) => {
    const requestOptions = {
      method: 'GET',
      headers: {
        Accept: '*/*',
        Authorization: `Bearer ${jwtToken}`,
        'Accept-Encoding': 'gzip, deflate, br'
      }
    };

    const response = await fetch(
      BASE_URL + API_URL.getSumSubAccessToken,
      requestOptions
    );
    return await response.json();
  };

  public static checkKYCStatus = async (userID: string | string[]) => {
    const requestOptions = {
      method: 'PATCH',
      headers: {
        Accept: '*/*',
        'Accept-Encoding': 'gzip, deflate, br'
      }
    };

    const response = await fetch(
      BASE_URL + API_URL.checkKYCStatus + `?id=${userID}`,
      requestOptions
    );
    return await response.json();
  };

  public static changeOldPassword = async (
    oldPassword: string,
    password: string,
    confirmedPassword: string,
    jwtToken: string
  ) => {
    const requestOptions = {
      method: 'PATCH',
      headers: {
        'Content-Type': 'application/json',
        Accept: '*/*',
        Authorization: `Bearer ${jwtToken}`,
        'Accept-Encoding': 'gzip, deflate, br'
      },
      body: JSON.stringify({
        oldPassword: oldPassword,
        newPassword: password,
        newPasswordConfirmed: confirmedPassword
      })
    };

    const response = await fetch(
      BASE_URL + API_URL.changeOldPassword,
      requestOptions
    );

    return await response.json();
  };

  public static getCryptoCurrency = async (jwtToken: string) => {
    const requestOptions = {
      method: 'GET',
      headers: {
        Accept: '*/*',
        Authorization: `Bearer ${jwtToken}`,
        'Accept-Encoding': 'gzip, deflate, br'
      }
    };

    const response = await fetch(
      BASE_URL + API_URL.getCryptoCurrency,
      requestOptions
    );
    return await response.json();
  };

  public static getPaymentInstruction = async (
    jwtToken: string,
    currencyName: string | string[]
  ) => {
    const requestOptions = {
      method: 'GET',
      headers: {
        Accept: '*/*',
        Authorization: `Bearer ${jwtToken}`,
        'Accept-Encoding': 'gzip, deflate, br'
      }
    };

    const response = await fetch(
      BASE_URL + API_URL.getPaymentInstruction + `?key=${currencyName}`,
      requestOptions
    );
    return await response.json();
  };

  public static getPaymentAddress = async (
    jwtToken: string,
    currencyName: string | string[]
  ) => {
    const requestOptions = {
      method: 'GET',
      headers: {
        Accept: '*/*',
        Authorization: `Bearer ${jwtToken}`,
        'Accept-Encoding': 'gzip, deflate, br'
      }
    };

    const response = await fetch(
      BASE_URL + API_URL.getPaymentAddress + `?key=${currencyName}`,
      requestOptions
    );
    return await response.json();
  };

  public static updateKycState = async (
    jwtToken: string,
    state: string | string[]
  ) => {
    const requestOptions = {
      method: 'GET',
      headers: {
        Accept: '*/*',
        Authorization: `Bearer ${jwtToken}`,
        'Accept-Encoding': 'gzip, deflate, br'
      }
    };

    const response = await fetch(
      BASE_URL + API_URL.updateKycState + `?state=${state}`,
      requestOptions
    );
    return await response.json();
  };

  public static getUserTransactions = async (jwtToken: string) => {
    const requestOptions = {
      method: 'GET',
      headers: {
        Accept: '*/*',
        Authorization: `Bearer ${jwtToken}`,
        'Accept-Encoding': 'gzip, deflate, br'
      }
    };

    const response = await fetch(
      BASE_URL + API_URL.getUserTransactions,
      requestOptions
    );
    return await response.json();
  };
}
