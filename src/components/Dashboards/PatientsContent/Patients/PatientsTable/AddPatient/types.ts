export type AddPatientProps = {
  isOpen: boolean;
  setIsNewPatient?: (value: boolean) => void;
};

export type PatientListType = {
  firstName: string;
  lastName: string;
  nationalId: string;
  dateOfBirth: string;
  phoneNumber: string;
};
