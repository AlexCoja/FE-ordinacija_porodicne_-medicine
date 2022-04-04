import { EditPropertiesTypes } from '../PropertiesTable.types';

export type EditPropertyTypes = {
  isOpen: boolean;
  setIsEditModalOpen: (value: boolean) => void;
  editData: EditPropertiesTypes;
  updateEntries: Function;
};
