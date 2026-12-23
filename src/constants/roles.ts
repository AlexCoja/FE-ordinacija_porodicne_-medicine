/* Role names as the API stores them (in Serbian) */
export const ROLES = {
  SUPERADMIN: 'superadmin',
  DOCTOR: 'doktor',
  NURSE: 'sestra'
};

const ROLE_LABELS = {
  [ROLES.SUPERADMIN]: 'Superadmin',
  [ROLES.DOCTOR]: 'Doctor',
  [ROLES.NURSE]: 'Nurse'
};

export const getRoleLabel = (role?: string): string =>
  ROLE_LABELS[role] || role || '';
