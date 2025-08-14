import { createSlice, createAsyncThunk } from '@reduxjs/toolkit';
import SettingsService from './SettingsService';

// Async thunk to fetch settings
export const fetchSettings = createAsyncThunk(
  'settings/fetchSettings',
  async (uid, thunkAPI) => {
    try {
       const settings = await SettingsService.getSettings(uid);
       return settings;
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
      Object.assign(state, action.payload);
    },
    updateBackgroundColor(state, action) {
      state.backgroundColor = action.payload;
      localStorage.setItem('backgroundColor', action.payload);
    },
    updateQuote(state, action) {
      state.quote = action.payload;
      localStorage.setItem('quote', action.payload)
    },
    loadSettingsFromLocal: (state) => {
      const storedBg = localStorage.getItem('backgroundColor');
      const storedQuote = localStorage.getItem('quote');
      if (storedBg) state.backgroundColor = storedBg;
      if (storedQuote) state.quote = storedQuote;
    }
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

export const { setSettings, updateBackgroundColor, updateQuote, loadSettingsFromLocal } = settingsSlice.actions;
export default settingsSlice.reducer;
