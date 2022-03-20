import { createSlice } from '@reduxjs/toolkit';
import type { PayloadAction } from '@reduxjs/toolkit';
import type { AppThunk } from 'src/store';

interface TwoFVTypes {
  is2FV: boolean;
}

const initialState: TwoFVTypes = {
  is2FV: false
};

const TwoFVSlice = createSlice({
  name: 'two_factor_auth',
  initialState,
  reducers: {
    updateState(state: TwoFVTypes, action: PayloadAction<boolean>): void {
      const isEnabled = action.payload;

      state.is2FV = isEnabled;
    }
  }
});

export const { reducer } = TwoFVSlice;

export const update2FV =
  (isEnabled: boolean): AppThunk =>
  async (dispatch): Promise<void> => {
    dispatch(TwoFVSlice.actions.updateState(isEnabled));
  };
