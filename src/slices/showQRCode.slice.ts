import { createSlice } from '@reduxjs/toolkit';
import type { PayloadAction } from '@reduxjs/toolkit';
import type { AppThunk } from 'src/store';

interface ShowQRCodeTypes {
  showQrCode?: boolean;
  qrImage?: string;
}

const initialState: ShowQRCodeTypes = {
  showQrCode: false,
  qrImage: ''
};

const ShowQRCodeSlice = createSlice({
  name: 'show_qr_code',
  initialState,
  reducers: {
    updateState(
      state: ShowQRCodeTypes,
      action: PayloadAction<ShowQRCodeTypes>
    ): void {
      const newStatus = action.payload;

      state.showQrCode = newStatus.showQrCode;
    },
    saveQRImage(
      state: ShowQRCodeTypes,
      action: PayloadAction<ShowQRCodeTypes>
    ): void {
      const newStatus = action.payload;

      state.qrImage = newStatus.qrImage;
    }
  }
});

export const { reducer } = ShowQRCodeSlice;

export const updateQRCodeState =
  (status: ShowQRCodeTypes): AppThunk =>
  async (dispatch): Promise<void> => {
    dispatch(ShowQRCodeSlice.actions.updateState(status));
  };

export const saveQRImage =
  (status: ShowQRCodeTypes): AppThunk =>
  async (dispatch): Promise<void> => {
    dispatch(ShowQRCodeSlice.actions.saveQRImage(status));
  };
