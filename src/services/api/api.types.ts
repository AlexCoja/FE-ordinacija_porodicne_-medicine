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
