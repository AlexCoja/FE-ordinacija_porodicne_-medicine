export type UserToDelete = {
  id: string;
};

export type DeleteUserProps = {
  isOpen: boolean;
  id: string;
  setUserToDelete: (value: UserToDelete) => void;
};
