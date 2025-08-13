import { createSlice, createAsyncThunk } from '@reduxjs/toolkit';
import SettingsService from './SettingsService';

// Async thunk to fetch settings
export const fetchSettings = createAsyncThunk(
  'settings/fetchSettings',
  async (uid, thunkAPI) => {
    try {
      return await SettingsService.getSettings(uid);
    } catch (error) {
      return thunkAPI.rejectWithValue(error.message);
    }
  }
);

const settingsSlice = createSlice({
  name: 'settings',
  initialState: {
    backgroundColor: 'white',
    quote: '',
    status: 'idle',
    error: null,
  },
  reducers: {
    setSettings(state, action) {
      const { backgroundColor, quote } = action.payload;
      if (backgroundColor !== undefined) state.backgroundColor = backgroundColor;
      if (quote !== undefined) state.quote = quote;
    },
    updateBackgroundColor(state, action) {
      state.backgroundColor = action.payload;
    },
    updateQuote(state, action) {
      state.quote = action.payload;
    },
  },
  extraReducers: (builder) => {
    builder
      .addCase(fetchSettings.pending, (state) => {
        state.status = 'loading';
        state.error = null;
      })
      .addCase(fetchSettings.fulfilled, (state, action) => {
        state.status = 'succeeded';
        const { backgroundColor, quote } = action.payload;
        if (backgroundColor !== undefined) state.backgroundColor = backgroundColor;
        if (quote !== undefined) state.quote = quote;
      })
      .addCase(fetchSettings.rejected, (state, action) => {
        state.status = 'failed';
        state.error = action.payload;
      });
  },
});

export const { setSettings, updateBackgroundColor, updateQuote } = settingsSlice.actions;
export default settingsSlice.reducer;
