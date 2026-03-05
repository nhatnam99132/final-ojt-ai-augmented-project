// errorsSlice.ts
import { createSlice, PayloadAction } from '@reduxjs/toolkit';
import { VehicleQuery } from '../../interfaces/VehicleInterface';

const initialState: VehicleQuery = {
  page: 0,
  size: 10,
  search: ''
};

const searchSlice = createSlice({
  name: 'search',
  initialState,
  reducers: {
    setQuery: (state, action: PayloadAction<VehicleQuery>) => {
      state = action.payload;
    },
    setSearch: (state, action: PayloadAction<string>) => {
      state.search = action.payload;
    },
    setSize: (state, action: PayloadAction<number>) => {
      state.size = action.payload;
    },
    setPage: (state, action: PayloadAction<number>) => {
      state.page = action.payload;
    },
    nextPage: (state) => {
      state.page += 1;
    },
    prevPage: (state) => {
      state.page = Math.max(state.page - 1, 0);
    }
  },
});

export const { setQuery, setSearch, setSize, setPage, nextPage, prevPage } = searchSlice.actions;
export default searchSlice.reducer;
