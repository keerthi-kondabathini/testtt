import { createSlice } from '@reduxjs/toolkit';

let initialState = {
  filterColumn: []
};

export const slice = createSlice({
  name: 'dataPersistSlice',
  initialState,
  reducers: {
    setFilterColumn: (state, action) => {
      state.filterColumn = action.payload;
    }
  }
});

export const { setFilterColumn, getFilterColumn } = slice.actions;
export const selectFilterColumn = (state) => state.persistedState?.filterColumn;
export default slice.reducer;
