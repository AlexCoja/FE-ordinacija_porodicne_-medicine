export interface Filters {
  status?: UserTableStatus;
}

export type UserTableStatus = 'success' | 'failed' | 'pending';

export type TransactionDataTypes = {
  address: string;
  amount: number;
  usdAmount: number;
  dxtaAmount: number;
  txHash: string;
  state: string;
  dateCreated: string;
};
