import { createSlice, PayloadAction } from '@reduxjs/toolkit';
import { type AuthState, type AuthData } from '../../interfaces/AuthInterface';

const initialState: AuthState = {
  auth: (() => {
    const storedAuth = localStorage.getItem('auth');
    return storedAuth ? JSON.parse(storedAuth) as AuthData : null;
  })(),
};

const authSlice = createSlice({
  name: 'auth',
  initialState,
  reducers: {
    login: (state, action: PayloadAction<AuthData>) => {
      state.auth = action.payload;
      localStorage.setItem('auth', JSON.stringify(action.payload));
    },
    logout: (state) => {
      state.auth = null;
      localStorage.removeItem('auth');
    },
  },
});

export const { login, logout } = authSlice.actions;
export default authSlice.reducer;
