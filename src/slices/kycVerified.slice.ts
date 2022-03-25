import { createSlice } from '@reduxjs/toolkit';
import type { PayloadAction } from '@reduxjs/toolkit';
import type { AppThunk } from 'src/store';

interface KYCTypes {
  kycStatus: string;
}

const initialState: KYCTypes = {
  kycStatus: ''
};

const KYCSlice = createSlice({
  name: 'kyc_verified',
  initialState,
  reducers: {
    updateState(state: KYCTypes, action: PayloadAction<string>): void {
      const newStatus = action.payload;

      state.kycStatus = newStatus;
    }
  }
});

export const { reducer } = KYCSlice;

export const updateKYCState =
  (status: string): AppThunk =>
  async (dispatch): Promise<void> => {
    dispatch(KYCSlice.actions.updateState(status));
  };
