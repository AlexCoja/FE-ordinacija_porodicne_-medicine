import { createSlice } from '@reduxjs/toolkit';
import type { PayloadAction } from '@reduxjs/toolkit';
import type { AppThunk } from 'src/store';

interface KYCTypes {
  kycStatus: string;
  paymentAddress: string;
}

const initialState: KYCTypes = {
  kycStatus: '',
  paymentAddress: ''
};

const KYCSlice = createSlice({
  name: 'kyc_verified',
  initialState,
  reducers: {
    updateState(state: KYCTypes, action: PayloadAction<string>): void {
      const newStatus = action.payload;

      state.kycStatus = newStatus;
    },
    updateCryptoAddress(state: KYCTypes, action: PayloadAction<string>): void {
      const newAddress = action.payload;

      state.paymentAddress = newAddress;
    }
  }
});

export const { reducer } = KYCSlice;

export const updateKYCState =
  (status: string): AppThunk =>
  async (dispatch): Promise<void> => {
    dispatch(KYCSlice.actions.updateState(status));
  };

export const updateCryptoAddress =
  (status: string): AppThunk =>
  async (dispatch): Promise<void> => {
    dispatch(KYCSlice.actions.updateCryptoAddress(status));
  };
