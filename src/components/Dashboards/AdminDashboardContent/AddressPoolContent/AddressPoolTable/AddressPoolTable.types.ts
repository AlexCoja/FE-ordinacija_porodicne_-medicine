export interface Filters {
  status?: UserTableStatus;
}

export interface RoleFilters {
  status?: UserRoleStatus;
}

export interface BannedFilters {
  status?: BannedStatus;
}

export type UserTableStatus = 'active' | 'banned';
export type UserRoleStatus = 'admin' | 'user';
export type BannedStatus = 'yes' | 'no';

export type AddressPoolTypes = {
  id: number;
  userId: string;
  address: string;
  dateCreated: string;
  dateTaken: string;
};
