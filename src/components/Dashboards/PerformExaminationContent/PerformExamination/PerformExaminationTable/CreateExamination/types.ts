export type CreateExaminationProps = {
  isOpen: boolean;
  setIsCreateExamination?: (value: boolean) => void;
};

export type PatientListType = [
  {
    id: string;
    firstName: string;
    lastName: string;
    nationalId: string;
    dateOfBirth: string;
    phoneNumber: string;
  }
];

export type DoctorType = {
  id: string;
  firstName: string;
  lastName: string;
  nationalId: string;
  dateOfBirth: string;
  phoneNumber: string;
  createdAt: string;
  isActive: boolean;
};

export type DiagnosisType = [
  {
    id: string;
    diagnosisName: string;
  }
];

export type ExaminationType = {
  patientId: string;
  doctorId: string;
  diagnosisId: string;
};
