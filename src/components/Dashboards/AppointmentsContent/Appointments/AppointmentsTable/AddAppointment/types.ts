export type AddAppointmentProps = {
  isOpen: boolean;
  setIsNewAppointment?: (value: boolean) => void;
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

export type NurseListType = [
  {
    id: string;
    firstName: string;
    lastName: string;
    nationalId: string;
    dateOfBirth: string;
    phoneNumber: string;
  }
];

export type AddAppointmentTypes = {
  patientId: string;
  nurseId: string;
  appointmentDate: string;
};
