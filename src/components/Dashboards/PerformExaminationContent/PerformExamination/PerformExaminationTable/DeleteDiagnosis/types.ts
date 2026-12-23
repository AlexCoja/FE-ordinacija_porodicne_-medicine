export type DiagnosisToDelete = {
  id: string;
};

export type DeleteDiagnosisProps = {
  isOpen: boolean;
  id: string;
  setDiagnosisToDelete: (value: DiagnosisToDelete) => void;
};
