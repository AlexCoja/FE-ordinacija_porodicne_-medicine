// Types //
import {
  AddNewUserTypes,
  LoginDataParams,
  RegisterDataParams
} from './api.types';
import { TransactionDataTypes } from '@/components/Dashboards/AdminDashboardContent/AllTransactions/AllTransactionsTable/AllTransactionsTable.types';
import { AddTransactionTypes } from '@/components/Dashboards/AdminDashboardContent/AllTransactions/AddNewTransactionModal/AddNewTransaction.type';
import { EditPropertiesTypes } from '@/components/Dashboards/AdminDashboardContent/PropertiesContent/PropertiesTable/PropertiesTable.types';

// Consatns //
import { API_URL, BASE_URL } from './api.constants';

export class APIService {
  // >>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>> AUTHORISATION SERVICES SECTION <<<<<<<<<<<<<<<<<<<<<<<<<<<<<<<<<<<<<<<<<< //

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
      BASE_URL + API_URL.confirmEmail + `?userId=${userId}`,
      requestOptions
    );
    return await response.json();
  };

  // >>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>> USER DASHBOARD SECTION <<<<<<<<<<<<<<<<<<<<<<<<<<<<<<<<<<<<< //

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

  public static updateKycState = async (jwtToken: string) => {
    const requestOptions = {
      method: 'PATCH',
      headers: {
        Accept: '*/*',
        Authorization: `Bearer ${jwtToken}`,
        'Accept-Encoding': 'gzip, deflate, br'
      }
    };

    const response = await fetch(
      BASE_URL + API_URL.updateKycState,
      requestOptions
    );
    return await response.json();
  };

  public static getUserTransactions = async (jwtToken: string, data: {}) => {
    const requestOptions = {
      method: 'POST',
      headers: {
        Accept: '*/*',
        Authorization: `Bearer ${jwtToken}`,
        'Accept-Encoding': 'gzip, deflate, br',
        'Content-Type': 'application/json'
      },
      body: JSON.stringify(data)
    };

    const response = await fetch(
      BASE_URL + API_URL.getUserTransactions,
      requestOptions
    );
    return await response.json();
  };

  /*    >>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>> ADMIN DASHBOARD SECTION <<<<<<<<<<<<<<<<<<<<<<<<<<<<<<<<<<<<<<<<<<<<<  */

  public static getAllUsers = async (jwtToken: string, data: {}) => {
    const requestOptions = {
      method: 'POST',
      headers: {
        Accept: '*/*',
        Authorization: `Bearer ${jwtToken}`,
        'Accept-Encoding': 'gzip, deflate, br',
        'Content-Type': 'application/json'
      },
      body: JSON.stringify(data)
    };

    const response = await fetch(
      BASE_URL + API_URL.getAllUsers,
      requestOptions
    );
    return await response.json();
  };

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

  public static requestChangeUserPassword = async (userEmail: string) => {
    const requestOptions = {
      method: 'GET',
      headers: {
        Accept: '*/*',
        'Accept-Encoding': 'gzip, deflate, br'
      }
    };

    const response = await fetch(
      BASE_URL + API_URL.recoverPassword + `?email=${userEmail}`,
      requestOptions
    );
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

  public static anonymiseUser = async (jwtToken: string, userId: string) => {
    const requestOptions = {
      method: 'POST',
      headers: {
        Accept: '*/*',
        Authorization: `Bearer ${jwtToken}`,
        'Accept-Encoding': 'gzip, deflate, br',
        'Content-Type': 'application/json'
      },
      body: JSON.stringify({ userId: userId })
    };

    const response = await fetch(
      BASE_URL + API_URL.anonymiseUser,
      requestOptions
    );
    return await response.json();
  };

  public static getAllTransactions = async (jwtToken: string, data: {}) => {
    const requestOptions = {
      method: 'POST',
      headers: {
        Accept: '*/*',
        Authorization: `Bearer ${jwtToken}`,
        'Accept-Encoding': 'gzip, deflate, br',
        'Content-Type': 'application/json'
      },

      body: JSON.stringify(data)
    };

    const response = await fetch(
      BASE_URL + API_URL.getAllTransactions,
      requestOptions
    );
    return await response.json();
  };

  public static updateCurrentTransaction = async (
    jwtToken: string,
    data: TransactionDataTypes
  ) => {
    const requestOptions = {
      method: 'PATCH',
      headers: {
        Accept: '*/*',
        Authorization: `Bearer ${jwtToken}`,
        'Accept-Encoding': 'gzip, deflate, br',
        'Content-Type': 'application/json-patch+json'
      },
      body: JSON.stringify(data)
    };

    const response = await fetch(
      BASE_URL + API_URL.updateCurrentTransaction,
      requestOptions
    );

    return await response.json();
  };

  public static confirmTransaction = async (
    jwtToken: string,
    transactionId: number
  ) => {
    const requestOptions = {
      method: 'PATCH',
      headers: {
        Accept: '*/*',
        Authorization: `Bearer ${jwtToken}`,
        'Accept-Encoding': 'gzip, deflate, br'
      }
    };

    const response = await fetch(
      BASE_URL + API_URL.confirmTransaction + `?id=${transactionId}`,
      requestOptions
    );
    return await response.json();
  };

  public static cancelTransaction = async (
    jwtToken: string,
    transactionId: number
  ) => {
    const requestOptions = {
      method: 'PATCH',
      headers: {
        Accept: '*/*',
        Authorization: `Bearer ${jwtToken}`,
        'Accept-Encoding': 'gzip, deflate, br'
      }
    };

    const response = await fetch(
      BASE_URL + API_URL.cancelTransaction + `?id=${transactionId}`,
      requestOptions
    );
    return await response.json();
  };

  public static getAddressPool = async (jwtToken: string, data: {}) => {
    const requestOptions = {
      method: 'POST',
      headers: {
        Accept: '*/*',
        Authorization: `Bearer ${jwtToken}`,
        'Accept-Encoding': 'gzip, deflate, br',
        'Content-Type': 'application/json'
      },

      body: JSON.stringify(data)
    };

    const response = await fetch(
      BASE_URL + API_URL.getAddressPool,
      requestOptions
    );
    return await response.json();
  };

  public static getPropertiesDescription = async (
    jwtToken: string,
    key: string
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
      BASE_URL + API_URL.getPropertiesDescription + `?key=${key}`,
      requestOptions
    );
    return await response.json();
  };

  public static getKYConfirmedUsers = async (jwtToken: string) => {
    const requestOptions = {
      method: 'GET',
      headers: {
        Accept: '*/*',
        Authorization: `Bearer ${jwtToken}`,
        'Accept-Encoding': 'gzip, deflate, br'
      }
    };

    const response = await fetch(
      BASE_URL + API_URL.getKYConfirmedUsers,
      requestOptions
    );
    return await response.json();
  };

  public static addNewTransaction = async (
    jwtToken: string,
    data: AddTransactionTypes
  ) => {
    const requestOptions = {
      method: 'POST',
      headers: {
        Accept: '*/*',
        Authorization: `Bearer ${jwtToken}`,
        'Accept-Encoding': 'gzip, deflate, br',
        'Content-Type': 'application/json'
      },

      body: JSON.stringify(data)
    };

    const response = await fetch(
      BASE_URL + API_URL.addNewTransaction,
      requestOptions
    );
    return await response.json();
  };

  public static addNewAddresses = async (
    jwtToken: string,
    addresses: string
  ) => {
    const requestOptions = {
      method: 'POST',
      headers: {
        Accept: '*/*',
        Authorization: `Bearer ${jwtToken}`,
        'Accept-Encoding': 'gzip, deflate, br',
        'Content-Type': 'application/json'
      },

      body: JSON.stringify({ addressesString: addresses })
    };

    const response = await fetch(
      BASE_URL + API_URL.addNewAddresses,
      requestOptions
    );
    return await response.json();
  };

  public static getTodaysContributions = async (jwtToken: string, data: {}) => {
    const requestOptions = {
      method: 'POST',
      headers: {
        Accept: '*/*',
        Authorization: `Bearer ${jwtToken}`,
        'Accept-Encoding': 'gzip, deflate, br',
        'Content-Type': 'application/json'
      },

      body: JSON.stringify(data)
    };

    const response = await fetch(
      BASE_URL + API_URL.getTodaysContributions,
      requestOptions
    );
    return await response.json();
  };

  public static getAllProperties = async (jwtToken: string, data: {}) => {
    const requestOptions = {
      method: 'POST',
      headers: {
        Accept: '*/*',
        Authorization: `Bearer ${jwtToken}`,
        'Accept-Encoding': 'gzip, deflate, br',
        'Content-Type': 'application/json'
      },

      body: JSON.stringify(data)
    };

    const response = await fetch(
      BASE_URL + API_URL.getAllProperties,
      requestOptions
    );
    return await response.json();
  };

  public static updateProperty = async (
    jwtToken: string,
    data: EditPropertiesTypes
  ) => {
    const requestOptions = {
      method: 'POST',
      headers: {
        Accept: '*/*',
        Authorization: `Bearer ${jwtToken}`,
        'Accept-Encoding': 'gzip, deflate, br',
        'Content-Type': 'application/json'
      },

      body: JSON.stringify(data)
    };

    const response = await fetch(
      BASE_URL + API_URL.updateProperty,
      requestOptions
    );
    return await response.json();
  };

  public static getUserReport = async (
    jwtToken: string,
    startDate: string,
    endDate: string
  ) => {
    const requestOptions = {
      method: 'GET',
      headers: {
        Accept: '*/*',
        Authorization: `Bearer ${jwtToken}`,
        'Accept-Encoding': 'gzip, deflate, br',
        'Content-Type': 'application/json'
      }
    };

    const response = await fetch(
      BASE_URL +
        API_URL.getUserReport +
        `?StartDate=${startDate}&EndDate=${endDate}`,
      requestOptions
    );
    return await response.json();
  };

  public static getTransactionReport = async (
    jwtToken: string,
    startDate: string,
    endDate: string
  ) => {
    const requestOptions = {
      method: 'GET',
      headers: {
        Accept: '*/*',
        Authorization: `Bearer ${jwtToken}`,
        'Accept-Encoding': 'gzip, deflate, br',
        'Content-Type': 'application/json'
      }
    };

    const response = await fetch(
      BASE_URL +
        API_URL.getTransactionReport +
        `?StartDate=${startDate}&EndDate=${endDate}`,
      requestOptions
    );
    return await response.json();
  };
}
