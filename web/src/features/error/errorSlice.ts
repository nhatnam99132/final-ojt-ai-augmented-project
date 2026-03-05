// errorsSlice.ts
import { createSlice, PayloadAction } from '@reduxjs/toolkit';
import { VehicleErrors } from '../../interfaces/VehicleInterface';

const initialState: VehicleErrors = {};

const errorsSlice = createSlice({
  name: 'errors',
  initialState,
  reducers: {
    setErrors: (state, action: PayloadAction<VehicleErrors>) => {
      return action.payload;
    },
    clearErrors: () => {
      return {};
    },
  },
});

export const { setErrors, clearErrors } = errorsSlice.actions;
export default errorsSlice.reducer;
