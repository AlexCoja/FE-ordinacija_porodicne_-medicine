export type AddDoctorProps = {
  isOpen: boolean;
  setIsNewDoctor?: (value: boolean) => void;
};

export type DoctorListType = {
  firstName: string;
  lastName: string;
  nationalId: string;
  dateOfBirth: string;
  phoneNumber: string;
};
