export const API_URL = {
  login: 'api/Auth/Login',
  register: 'api/User/Register',
  recoverPassword: 'api/User/RequestPasswordReset',
  changePassword: 'api/User/ForgotPassword',
  changeOldPassword: 'api/User/ResetPassword',
  getQRCode: 'api/User/GenerateTotpQrCodeForUser',
  verifyQRCode: 'api/User/VerifyTotpCode',
  enable2FV: 'api/User/EnableTwoFactorAuthentication',
  disable2FV: 'api/User/DisableTwoFactorAuthentication',
  getSumSubAccessToken: 'api/Configuration/GenerateSumSubAccessToken',
  checkKYCStatus: 'api/User/KycVerifiedWebhook',
  confirmEmail: 'api/User/ConfirmEmail',
  getCryptoCurrency: 'api/Currency/Lookup',
  getPaymentInstruction: 'api/Property/Get',
  getPaymentAddress: '',
  updateKycState: '',
  getUserTransactions: 'api/Transaction/ListByUser'
};

export const BASE_URL = 'https://api.dev.dexstar.xyz/';
