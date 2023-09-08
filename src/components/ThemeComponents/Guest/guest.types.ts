export type CurrentUserData = {
  id: string;
  role: string;
  twoFactorAuth: string;
  email: string;
  state: string;
  tokenDateIssued: string;
  exp?: number;
  iat?: number;
  nbf?: number;
};
