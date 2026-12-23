export type AddNurseProps = {
  isOpen: boolean;
  setIsNewNurse?: (value: boolean) => void;
};

export type NurseListType = {
  firstName: string;
  lastName: string;
  nationalId: string;
  dateOfBirth: string;
  phoneNumber: string;
};
