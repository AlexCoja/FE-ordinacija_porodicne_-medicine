export const ALL_TRANSACTION_TABLE_HEADERS = [
  'ADDRESS',
  'AMOUNT',
  'USD AMOUNT',
  'DXTA AMOUNT',
  'TX HASH',
  'DATE CREATED',
  'STATUS',
  'ACTIONS'
];

export const ALL_TRANSACTION_TABLE_HEADERS_ADMIN_READER = [
  'ADDRESS',
  'AMOUNT',
  'USD AMOUNT',
  'DXTA AMOUNT',
  'TX HASH',
  'DATE CREATED'
];

export const ADD_NEW_TRANSACTION = 'Add new transaction';

export const statusOptions = [
  {
    id: 'all',
    name: 'All'
  },
  {
    id: 'success',
    name: 'Success'
  },
  {
    id: 'pending',
    name: 'Pending'
  },
  {
    id: 'failed',
    name: 'Failed'
  }
];

export const EMPTY_TRANSACTIONS_LIST = [
  {
    address: '',
    amount: 0,
    usdAmount: 0,
    dxtaAmount: 0,
    txHash: '',
    state: '',
    dateCreated: '',
    id: 0
  }
];

export const EMPTY_TRANSACTIONS_OBJECT_STATE = {
  passData: {
    address: '',
    amount: 0,
    usdAmount: 0,
    dxtaAmount: 0,
    txHash: '',
    id: 0,
    index: 0
  }
};
