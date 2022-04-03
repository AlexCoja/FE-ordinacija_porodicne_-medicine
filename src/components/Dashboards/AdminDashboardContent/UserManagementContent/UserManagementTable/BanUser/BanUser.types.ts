export type BanUserDataTypes = {
  userId: string;
  userEmail: string;
};

export type BanUserTypes = {
  isOpen: boolean;
  userId: string;
  userEmail: string;
  setBanUserData: (value: BanUserDataTypes) => void;
};
