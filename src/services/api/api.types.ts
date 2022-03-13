// Login //
export type LoginResponseData = {
  role: string;
  is2FVEnabled: boolean;
  //TODO: Define when response come
};

export type LoginDataParams = {
  email: string;
  password: string;
};

// Register //
export type RegisterResponseData = {
  userId: string;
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