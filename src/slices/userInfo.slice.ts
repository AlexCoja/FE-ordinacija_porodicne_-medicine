import { createSlice } from '@reduxjs/toolkit';
import type { PayloadAction } from '@reduxjs/toolkit';
import type { AppThunk } from 'src/store';
import { CurrentUser } from '@/services/api/api.types';

interface UserInfoTypes {
  role: string;
  lastLogin: string;
  email: string;
  KYCstatus: string;
  address: string;
  isQRCodeScaned: string;
}

const initialState: UserInfoTypes = {
  role: '',
  lastLogin: '',
  email: '',
  KYCstatus: '',
  address: '',
  isQRCodeScaned: ''
};

const UserInfoSlice = createSlice({
  name: 'user_info',
  initialState,
  reducers: {
    updateState(
      state: UserInfoTypes,
      action: PayloadAction<CurrentUser>
    ): void {
      const currentUserInfo = action.payload;

      state.role = currentUserInfo.role;
      state.lastLogin = currentUserInfo.lastlogin;
      state.email = currentUserInfo.email;
      state.KYCstatus = currentUserInfo.state;
      state.address = currentUserInfo.address;
      state.isQRCodeScaned = currentUserInfo.isQRCodeScaned;
    }
  }
});

export const { reducer } = UserInfoSlice;

export const updateUserInfo =
  (data: CurrentUser): AppThunk =>
  async (dispatch): Promise<void> => {
    dispatch(UserInfoSlice.actions.updateState(data));
  };
