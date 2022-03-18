export const API_URL = {
  login: 'api/Auth/Login',
  register: 'api/User/Register',
  recoverPassword: '',
  changePassword: '',
  getQRCode: 'api/User/GenerateTotpQrCodeForUser',
  verifyQRCode: 'api/User/VerifyTotpCode',
  enable2FV: 'api/User/EnableTwoFactorAuthentication',
  getSumSubAccessToken: 'api/Configuration/GenerateSumSubAccessToken'
};

export const BASE_URL = process.env.NEXT_PUBLIC_BASE_URL;
