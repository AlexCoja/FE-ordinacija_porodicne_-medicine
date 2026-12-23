import { DoctorType } from './types';

export const MAIN_TITLE = 'Create examination';
export const SUBTITLE =
  'To create an examination quickly, choose the patient, the doctor and the diagnosis from the lists';

export const CHOOSE_DOCTOR_DROPDOWN_LABEL = 'Choose a doctor';
export const CHOOSE_PATIENT_DROPDOWN_LABEL = 'Choose a patient';
export const CHOOSE_DIAGNOSIS_DROPDOWN_LABEL = 'Choose a diagnosis';

export const BANNER_SUCCESS_MESSAGE = 'Examination created!';
export const SUBMIT_BUTTON_PLACEHOLDER = 'Create examination';

export const EMPTY_LIST: DoctorType = {
  id: '',
  firstName: 'Leanne',
  lastName: 'Graham',
  nationalId: '1122334455667',
  dateOfBirth: '21/12/1990',
  phoneNumber: '065/222/123',
  createdAt: '2021-12-12'
};

export const EMPTY_DIAGNOSIS = {
  id: '',
  diagnosisName: ''
};
