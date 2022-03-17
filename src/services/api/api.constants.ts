import { env } from "process";

env.NEXT_PUBLIC_BASE_URL = 'https://api.dev.dexstar.xyz/'


export const API_URL = {
  login: 'api/Auth/Login',
  register: 'api/User/Register',
  recoverPassword: '',
  changePassword: '',
  getQRCode: 'api/User/GenerateTotpQrCodeForUser',
  verifyQRCode: 'api/User/VerifyTotpCode',
  enable2FV: ''
};

export const BASE_URL = env.NEXT_PUBLIC_BASE_URL;
