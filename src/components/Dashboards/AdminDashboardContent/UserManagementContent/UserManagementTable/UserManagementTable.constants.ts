export const ADD_NEW_USER_BUTTON_TEXT = 'Add New User';
export const STATUS_LABEL = 'Status';
export const EDIT_BUTTON_TOOLTIP = 'Request Change Password for User';
export const BAN_USER_TOOLTIP = 'Ban User';
export const GDPR_USER_TOOLTIP = 'Hide user info | GDPR policy';

export const BAN_USER_DATA_EMPTY_STATE = {
  userId: '',
  userEmail: ''
};

export const USER_MANAGEMENT_TABLE_HEADERS = [
  'User Address',
  'User Role',
  '2FA Enabled',
  'Status',
  'Actions'
];

export const USER_MANAGEMENT_TABLE_HEADERS_ADMIN_READER = [
  'User Address',
  'User Role',
  '2FA Enabled',
  'Status'
];

export const statusOptions = [
  {
    id: 'all',
    name: 'All'
  },
  {
    id: 'success',
    name: 'Active'
  },
  {
    id: 'banned',
    name: 'Banned'
  }
];

export const EMPTY_USERS_LIST = [
  {
    id: '',
    email: '',
    state: '',
    twoFactorAuth: false,
    roles: [],
    banned: false
  }
];
