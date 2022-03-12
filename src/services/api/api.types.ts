export type GetLoginDataResult = {
  role: string;
  is2FVEnabled: boolean;
  //TODO: Define when response come
};

export type LoginDataParams = {
  email: string;
  password: string;
};
