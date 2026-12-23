export type ExaminationToDelete = {
  id: string;
};

export type DeleteExaminationProps = {
  isOpen: boolean;
  id: string;
  setExaminationToDelete: (value: ExaminationToDelete) => void;
};
