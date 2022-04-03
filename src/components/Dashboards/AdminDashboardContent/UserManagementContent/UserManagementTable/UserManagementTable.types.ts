export interface Filters {
  status?: UserTableStatus;
}

export interface RoleFilters {
  status?: UserRoleStatus;
}

export type UserTableStatus =
  | 'active'
  | 'banned'
  | 'created'
  | 'emailConfirmed'
  | 'kycFailed'
  | 'kycPending'
  | 'kycConfirmed';

export type UserRoleStatus = 'adminEditor' | 'adminReader' | 'user';

export type UsersTypes = {
  id: string;
  email: string;
  state: string;
  twoFactorAuth: boolean;
  roles: Array<string>;
  banned: boolean;
};
