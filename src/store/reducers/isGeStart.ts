import { createSlice, PayloadAction } from '@reduxjs/toolkit';

interface GetStartPayload {
  getStart?: boolean;
  from?: string;
  isOnboarding?: boolean;
  token?: string;
}

const initialState: GetStartPayload = {
  getStart: false,
  from: '',
  isOnboarding: false,
  token: undefined,
};

export const getStartSlice = createSlice({
  name: 'getStart',
  initialState,
  reducers: {
    setGetStartUser: (state, action: PayloadAction<GetStartPayload>) => {
      state.getStart = action.payload.getStart;
      state.from = action.payload.from;
      state.isOnboarding = action.payload.isOnboarding;
      state.token = action.payload.token;
    },
  },
});

export const { setGetStartUser } = getStartSlice.actions;
export default getStartSlice.reducer;
