import { configureStore } from '@reduxjs/toolkit';
import vehicleReducer from '../features/vehicle/vehicleSlice';
import authReducer from '../features/auth/authSlice';
import errorReducer from '../features/error/errorSlice'
import searchReducer from '../features/vehicle/querySlice'

const store = configureStore({
  reducer: {
    // home: homeReducer,
    query: searchReducer,
    vehicle: vehicleReducer,
    auth: authReducer,
    errors: errorReducer,
  },
});

export type RootState = ReturnType<typeof store.getState>;
export type AppDispatch = typeof store.dispatch;

export default store;
