export const API_URL = {
  login: 'api/Auth/Login',
  register: 'api/User/Register',
  recoverPassword: 'forEmailSendEP//TBD',
  changePassword: 'api/User/ForgotPassword',
  changeOldPassword: 'api/User/ResetPassword',
  getQRCode: 'api/User/GenerateTotpQrCodeForUser',
  verifyQRCode: 'api/User/VerifyTotpCode',
  enable2FV: 'api/User/EnableTwoFactorAuthentication',
  disable2FV: 'api/User/DisableTwoFactorAuthentication',
  getSumSubAccessToken: 'api/Configuration/GenerateSumSubAccessToken',
  checkKYCStatus: '',
  confirmEmail: 'api/User/ConfirmEmail'
};

export const BASE_URL = process.env.NEXT_PUBLIC_BASE_URL;
