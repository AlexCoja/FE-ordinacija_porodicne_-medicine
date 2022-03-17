import ENV from '@/common/enviroment';

export const API_URL = {
  login: 'api/Auth/Login',
  register: 'api/User/Register',
  recoverPassword: '',
  changePassword: '',
  getQRCode: 'api/User/GenerateTotpQrCodeForUser',
  verifyQRCode: 'api/User/VerifyTotpCode',
  enable2FV: ''
};

export const BASE_URL = ENV.NEXT_PUBLIC_BASE_URL;
