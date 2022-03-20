export const API_URL = {
  login: 'api/Auth/Login',
  register: 'api/User/Register',
  recoverPassword: '',
  changePassword: '',
  getQRCode: 'api/User/GenerateTotpQrCodeForUser',
  verifyQRCode: 'api/User/VerifyTotpCode',
  enable2FV: 'api/User/EnableTwoFactorAuthentication',
  disable2FV: 'api/User/DisableTwoFactorAuthentication',
  getSumSubAccessToken: 'api/Configuration/GenerateSumSubAccessToken'
};

export const BASE_URL = 'https://api.dev.dexstar.xyz/';
// export const BASE_URL = process.env.NEXT_PUBLIC_BASE_URL;
