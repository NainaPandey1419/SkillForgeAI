import { createSlice, type PayloadAction } from '@reduxjs/toolkit';

const dashboardSlice = createSlice({
  name: 'dashboard',
  initialState: { range: '30d' },
  reducers: {
    setRange: (state, action: PayloadAction<string>) => {
      state.range = action.payload;
    }
  }
});

export const { setRange } = dashboardSlice.actions;
export default dashboardSlice.reducer;
