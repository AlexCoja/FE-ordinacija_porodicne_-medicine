import ENV from '@/common/enviroment';

export const API_URL = {
  login: 'Auth/Login',
  register: 'User/Register',
  recoverPassword: '',
  changePassword: ''
};

export const BASE_URL = ENV.NEXT_PUBLIC_BASE_URL;
