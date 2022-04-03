export type AddNewTransactionTypes = {
  isOpen: boolean;
  setIsAddNewTransaction?: (value: boolean) => void;
};

export type CurrencyListTypes = [
  {
    key: string;
    value: string;
  }
];

export type ConfirmedUsersTypes = [
  {
    key: string;
    value: string;
  }
];

export type AddTransactionTypes = {
  user: number;
  amount: number;
  currency: number;
};
