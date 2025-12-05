import { createSlice, PayloadAction } from '@reduxjs/toolkit';

export type ThemeType = 'default' | 'neutral';

interface ThemeState {
  useGradient: boolean;
}

const initialState: ThemeState = {
  useGradient: true,
};

export const themeSlice = createSlice({
  name: 'theme',
  initialState,
  reducers: {
    toggleGradient: state => {
      state.useGradient = !state.useGradient;
    },
    setGradient: (state, action: PayloadAction<boolean>) => {
      state.useGradient = action.payload;
    },
  },
});

export const { toggleGradient, setGradient } = themeSlice.actions;
export default themeSlice.reducer;
