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
  userId: number;
  currencyId: number;
  amount: number;
  usdAmount: number;
  dxtaAmount: number;
  apr: number;
  address: string;
  txHash: string;
};
