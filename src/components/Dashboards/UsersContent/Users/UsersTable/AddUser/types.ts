export type AddUserProps = {
  isOpen: boolean;
  setIsNewUser?: (value: boolean) => void;
};

export type UserType = {
  id?: string;
  firstName?: string;
  lastName?: string;
  email?: string;
  userRole?: string;
  isActive?: boolean;
};

export type RoleType = {
  id: string;
  name: string;
};
