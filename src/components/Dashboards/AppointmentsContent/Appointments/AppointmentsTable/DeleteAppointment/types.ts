export type AppointmentToDelete = {
  id: string;
};

export type DeleteAppointmentProps = {
  isOpen: boolean;
  id: string;
  setAppointmentToDelete: (value: AppointmentToDelete) => void;
};
