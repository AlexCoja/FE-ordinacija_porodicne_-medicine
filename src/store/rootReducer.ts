import { combineReducers } from '@reduxjs/toolkit';
import { reducer as calendarReducer } from '@/slices/themeSlices/calendar';
import { reducer as projectsBoardReducer } from '@/slices/themeSlices/projects_board';
import { reducer as mailboxReducer } from '@/slices/themeSlices/mailbox';
import { reducer as user_info } from '@/slices/userInfo.slice';
import { reducer as two_factor_auth } from '@/slices/twoFactorAuth.slice';
import { reducer as kyc_verified } from '@/slices/kycVerified.slice';
import { reducer as show_qr_code } from '@/slices/showQRCode.slice';

export const rootReducer = combineReducers({
  calendar: calendarReducer,
  projectsBoard: projectsBoardReducer,
  mailbox: mailboxReducer,
  userInfo: user_info,
  twoFactorAuth: two_factor_auth,
  kycVerified: kyc_verified,
  showQRCode: show_qr_code
});
