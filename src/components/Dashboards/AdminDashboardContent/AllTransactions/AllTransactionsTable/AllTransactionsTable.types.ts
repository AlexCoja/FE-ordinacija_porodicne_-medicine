export interface Filters {
  status?: UserTableStatus;
}

export type UserTableStatus = 'success' | 'failed' | 'pending';

export type TransactionDataTypes = {
  address?: string;
  amount: number;
  usdAmount: number;
  dxtaAmount: number;
  apr?: number;
  txHash?: string;
  state?: string;
  dateCreated?: string;
  id: number;
  apr?: number;
};

export type EditTransactionDataTypes = {
  closeModal?: Function;
  saveModal?: Function;
  isOpen?: boolean;
  passData?: {
    amount: number;
    usdAmount: number;
    dxtaAmount: number;
    apr: number;
    id: number;
    dateCreated?: string;
    index?: number;
  };
};
