// Login //
export type LoginResponseData = {
  id: string;
  role: string;
  twoFactorAuth: string;
  email: string;
  state: string;
  tokenDateIssued: string;
  exp?: number;
  iat?: number;
  nbf?: number;
  banned: string;
  address: string;
  showQrCode: string;
};

export type LoginDataParams = {
  email: string;
  password: string;
};

// Register //
export type RegisterResponseData = {
  userId: string;
  message: string;
};

export type RegisterDataParams = {
  email: string;
  password: string;
};

// Recover Password //
export type RecoverPasswordResponse = {
  userId: string;
};

// Change Password //
export type ChangePasswordResponse = {
  userId: string;
};

// QR Code Section //
export type QRCodeResponse = {
  qrImage: string;
};

export type VerifyQRCodeResponse = {
  currentUser: CurrentUser;
  isValid: boolean;
};

// 2FV //

// user info //
export type CurrentUser = {
  id?: string;
  role?: string;
  twoFactorAuth?: string;
  email?: string;
  state?: string;
  tokenDateIssued?: string;
  exp?: number;
  iat?: number;
  nbf?: number;
  lastlogin?: string;
  address?: string;
  showQrCode?: string;
};

// KYC //
export type KYCResponseTypes = {
  token: string;
  userId: string;
};

export type KYCSumSubTypes = {
  state: string;
  address: string;
};

// Crypto currency //
export type CryptoCurrencyTypes = [
  {
    key: string;
    value: string;
  }
];

export type PaymentInstructionTypes = {
  id: number;
  key: string;
  value: string;
  description: string;
  type: string;
};

export type AddNewUserTypes = {
  email: string;
  roles: Array<number>;
};
